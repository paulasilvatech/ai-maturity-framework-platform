use actix_web::{http::header, HttpRequest};
use anyhow::{anyhow, Result};
use jsonwebtoken::{decode, decode_header, Algorithm, DecodingKey, Validation};
use serde::Deserialize;
use std::sync::Mutex;
use std::sync::OnceLock;
use std::time::Instant;

use crate::config::AppConfig;

#[derive(Clone)]
pub struct AuthUser {
    pub oid: String,
    pub email: String,
    pub name: String,
    pub roles: Vec<String>,
}

#[derive(Deserialize)]
struct Claims {
    oid: Option<String>,
    preferred_username: Option<String>,
    name: Option<String>,
    roles: Option<Vec<String>>,
}

#[derive(Deserialize)]
struct Jwks {
    keys: Vec<Jwk>,
}

#[derive(Deserialize)]
struct Jwk {
    kid: Option<String>,
    kty: Option<String>,
    n: Option<String>,
    e: Option<String>,
}

struct JwksCache {
    keys: Vec<Jwk>,
    fetched_at: Instant,
    ttl_secs: u64,
}

impl JwksCache {
    fn new(ttl_secs: u64) -> Self {
        Self {
            keys: Vec::new(),
            fetched_at: Instant::now() - std::time::Duration::from_secs(ttl_secs + 1),
            ttl_secs,
        }
    }
    fn is_expired(&self) -> bool {
        self.fetched_at.elapsed().as_secs() > self.ttl_secs
    }
}

static JWKS_CACHE: OnceLock<Mutex<JwksCache>> = OnceLock::new();

fn get_jwks_cache(ttl_secs: u64) -> &'static Mutex<JwksCache> {
    JWKS_CACHE.get_or_init(|| Mutex::new(JwksCache::new(ttl_secs)))
}

pub async fn extract_user(req: &HttpRequest, config: &AppConfig) -> Result<AuthUser> {
    if config.is_dev() {
        return Ok(AuthUser {
            oid: "dev-user".to_string(),
            email: "dev@example.com".to_string(),
            name: "Dev User".to_string(),
            roles: vec!["admin".to_string()],
        });
    }

    let auth_header = req
        .headers()
        .get(header::AUTHORIZATION)
        .ok_or_else(|| anyhow!("Missing Authorization header"))?
        .to_str()
        .map_err(|_| anyhow!("Invalid Authorization header"))?;

    let token = auth_header
        .strip_prefix("Bearer ")
        .ok_or_else(|| anyhow!("Authorization must be Bearer token"))?;

    let claims = decode_claims(token, config).await?;

    Ok(AuthUser {
        oid: claims.oid.unwrap_or_default(),
        email: claims.preferred_username.unwrap_or_default(),
        name: claims.name.unwrap_or_else(|| "Unknown".to_string()),
        roles: claims.roles.unwrap_or_else(|| vec!["viewer".to_string()]),
    })
}

async fn decode_claims(token: &str, config: &AppConfig) -> Result<Claims> {
    if config.azure_ad_tenant_id.is_empty() {
        return Err(anyhow!("AZURE_AD_TENANT_ID is required in non-development mode"));
    }

    if config.azure_ad_client_id.is_empty() {
        return Err(anyhow!("AZURE_AD_CLIENT_ID is required in non-development mode"));
    }

    let header = decode_header(token)?;
    let token_kid = header.kid;

    // Check if cache needs refreshing; collect keys to avoid holding lock during await
    let needs_refresh = {
        let cache = get_jwks_cache(config.jwks_cache_ttl_secs);
        let guard = cache.lock().map_err(|_| anyhow!("JWKS cache lock poisoned"))?;
        guard.is_expired()
    };

    if needs_refresh {
        let jwks_uri = format!(
            "https://login.microsoftonline.com/{}/discovery/v2.0/keys",
            config.azure_ad_tenant_id
        );
        let jwks = reqwest::get(&jwks_uri).await?.error_for_status()?.json::<Jwks>().await?;

        let cache = get_jwks_cache(config.jwks_cache_ttl_secs);
        let mut guard = cache.lock().map_err(|_| anyhow!("JWKS cache lock poisoned"))?;
        guard.keys = jwks.keys;
        guard.fetched_at = Instant::now();
    }

    // Collect key material while holding lock, then release before doing crypto work
    let key_pairs: Vec<(Option<String>, Option<String>, Option<String>)> = {
        let cache = get_jwks_cache(config.jwks_cache_ttl_secs);
        let guard = cache.lock().map_err(|_| anyhow!("JWKS cache lock poisoned"))?;
        guard.keys.iter().map(|k| (k.kid.clone(), k.n.clone(), k.e.clone())).collect()
    };

    let mut validation = Validation::new(Algorithm::RS256);
    validation.set_audience(&[config.azure_ad_client_id.clone()]);
    if !config.azure_ad_issuer.is_empty() {
        validation.set_issuer(&[config.azure_ad_issuer.clone()]);
    }

    let mut last_error = None;

    for (kid, n_opt, e_opt) in key_pairs {
        if let Some(expected_kid) = token_kid.as_deref() {
            if kid.as_deref() != Some(expected_kid) {
                continue;
            }
        }

        let n = match n_opt {
            Some(value) => value,
            None => continue,
        };

        let e = match e_opt {
            Some(value) => value,
            None => continue,
        };

        let decoding_key = DecodingKey::from_rsa_components(&n, &e)?;
        match decode::<Claims>(token, &decoding_key, &validation) {
            Ok(data) => return Ok(data.claims),
            Err(err) => last_error = Some(err.to_string()),
        }
    }

    Err(anyhow!(
        "JWT validation failed{}",
        last_error
            .map(|value| format!(": {}", value))
            .unwrap_or_default()
    ))
}

pub fn require_internal(user: &AuthUser) -> Result<()> {
    if user.roles.iter().any(|r| r == "admin" || r == "facilitator" || r == "viewer") {
        return Ok(());
    }
    Err(anyhow!("Forbidden"))
}

pub fn require_editor(user: &AuthUser) -> Result<()> {
    if user.roles.iter().any(|r| r == "admin" || r == "facilitator") {
        return Ok(());
    }
    Err(anyhow!("Forbidden"))
}

pub fn require_respondent(user: &AuthUser) -> Result<()> {
    if user.roles.iter().any(|r| matches!(r.as_str(), "admin" | "facilitator" | "assessment_lead" | "customer")) {
        return Ok(());
    }
    Err(anyhow!("Forbidden: respondent access required"))
}

pub fn require_assessment_lead(user: &AuthUser) -> Result<()> {
    if user.roles.iter().any(|r| matches!(r.as_str(), "admin" | "facilitator" | "assessment_lead")) {
        return Ok(());
    }
    Err(anyhow!("Forbidden: assessment_lead access required"))
}

pub fn require_score_visible(user: &AuthUser, current_session: i32) -> Result<()> {
    let is_restricted = user.roles.iter().any(|r| matches!(r.as_str(), "customer" | "assessment_lead"));
    if is_restricted && current_session < 5 {
        return Err(anyhow!("Scores are locked until Session 5"));
    }
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;

    fn make_user(roles: Vec<&str>) -> AuthUser {
        AuthUser {
            oid: "test".to_string(),
            email: "test@test.com".to_string(),
            name: "Test".to_string(),
            roles: roles.into_iter().map(String::from).collect(),
        }
    }

    #[test]
    fn test_require_internal_allows_admin() {
        assert!(require_internal(&make_user(vec!["admin"])).is_ok());
    }

    #[test]
    fn test_require_internal_allows_facilitator() {
        assert!(require_internal(&make_user(vec!["facilitator"])).is_ok());
    }

    #[test]
    fn test_require_internal_allows_viewer() {
        assert!(require_internal(&make_user(vec!["viewer"])).is_ok());
    }

    #[test]
    fn test_require_internal_denies_customer() {
        assert!(require_internal(&make_user(vec!["customer"])).is_err());
    }

    #[test]
    fn test_require_editor_allows_admin() {
        assert!(require_editor(&make_user(vec!["admin"])).is_ok());
    }

    #[test]
    fn test_require_editor_denies_viewer() {
        assert!(require_editor(&make_user(vec!["viewer"])).is_err());
    }

    #[test]
    fn test_require_respondent_allows_customer() {
        assert!(require_respondent(&make_user(vec!["customer"])).is_ok());
    }

    #[test]
    fn test_require_score_visible_blocks_customer_before_s5() {
        assert!(require_score_visible(&make_user(vec!["customer"]), 3).is_err());
    }

    #[test]
    fn test_require_score_visible_allows_customer_at_s5() {
        assert!(require_score_visible(&make_user(vec!["customer"]), 5).is_ok());
    }

    #[test]
    fn test_require_score_visible_allows_admin_anytime() {
        assert!(require_score_visible(&make_user(vec!["admin"]), 1).is_ok());
    }
}
