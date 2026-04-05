use std::env;

#[derive(Clone)]
pub struct AppConfig {
    pub port: u16,
    pub app_env: String,
    pub frontend_url: String,
    pub database_url: String,
    pub framework_data_path: String,
    pub azure_ad_tenant_id: String,
    pub azure_ad_client_id: String,
    pub azure_ad_issuer: String,
    pub jwks_cache_ttl_secs: u64,
    pub report_service_url: String,
    pub internal_service_secret: String,
    pub blob_endpoint: String,
    pub redis_url: String,
}

impl AppConfig {
    pub fn from_env() -> Self {
        let port = env::var("PORT").ok().and_then(|v| v.parse::<u16>().ok()).unwrap_or(3001);
        let app_env = env::var("APP_ENV").unwrap_or_else(|_| "production".to_string());
        let frontend_url = env::var("FRONTEND_URL").unwrap_or_else(|_| "http://localhost:3000".to_string());
        let database_url = env::var("DATABASE_URL").unwrap_or_else(|_| "postgresql://postgres:postgres@localhost:5432/ai_maturity_db".to_string());
        let framework_data_path = env::var("FRAMEWORK_DATA_PATH").unwrap_or_else(|_| "../../../docs/framework/scoring-criteria.json".to_string());
        let azure_ad_tenant_id = env::var("AZURE_AD_TENANT_ID").unwrap_or_default();
        let azure_ad_client_id = env::var("AZURE_AD_CLIENT_ID").unwrap_or_default();
        let azure_ad_issuer = env::var("AZURE_AD_ISSUER").unwrap_or_else(|_| {
            if azure_ad_tenant_id.is_empty() {
                String::new()
            } else {
                format!("https://login.microsoftonline.com/{}/v2.0", azure_ad_tenant_id)
            }
        });
        let jwks_cache_ttl_secs = env::var("JWKS_CACHE_TTL_SECS")
            .ok()
            .and_then(|v| v.parse::<u64>().ok())
            .unwrap_or(3600);

        let report_service_url = env::var("REPORT_SERVICE_URL").unwrap_or_else(|_| "http://localhost:3002".to_string());
        let internal_service_secret = env::var("INTERNAL_SERVICE_SECRET").unwrap_or_else(|_| "dev-secret".to_string());
        let blob_endpoint = env::var("BLOB_ENDPOINT").unwrap_or_else(|_| "http://localhost:10000/devstoreaccount1".to_string());
        let redis_url = env::var("REDIS_URL").unwrap_or_else(|_| "redis://localhost:6379".to_string());

        Self {
            port,
            app_env,
            frontend_url,
            database_url,
            framework_data_path,
            azure_ad_tenant_id,
            azure_ad_client_id,
            azure_ad_issuer,
            jwks_cache_ttl_secs,
            report_service_url,
            internal_service_secret,
            blob_endpoint,
            redis_url,
        }
    }

    pub fn is_dev(&self) -> bool {
        self.app_env.eq_ignore_ascii_case("development")
    }
}
