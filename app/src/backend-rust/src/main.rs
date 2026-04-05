mod auth;
mod config;
mod db;
mod framework;
mod graphql;
mod models;
mod scoring;
mod storage;

use std::sync::Arc;

use actix_cors::Cors;
use actix_web::{middleware::Logger, web, App, HttpRequest, HttpResponse, HttpServer};
use anyhow::Result;
use async_graphql::http::{playground_source, GraphQLPlaygroundConfig};
use async_graphql_actix_web::{GraphQLRequest, GraphQLResponse};

use crate::config::AppConfig;

#[actix_web::main]
async fn main() -> Result<()> {
    dotenvy::dotenv().ok();
    tracing_subscriber::fmt().with_env_filter("info").init();

    let config = AppConfig::from_env();

    if config.is_dev() {
        tracing::warn!("Running in DEVELOPMENT mode — auth bypass enabled. Do NOT use in production.");
    } else {
        // Validate required auth config in production
        if config.azure_ad_tenant_id.is_empty() || config.azure_ad_client_id.is_empty() {
            tracing::error!("AZURE_AD_TENANT_ID and AZURE_AD_CLIENT_ID are required in production mode");
            std::process::exit(1);
        }
    }

    let pool = db::create_pool(&config.database_url).await?;
    db::run_migrations(&pool).await?;

    // Redis connection for score caching
    let redis_client = redis::Client::open(config.redis_url.clone())?;
    let redis_conn = redis::aio::ConnectionManager::new(redis_client).await
        .map_err(|e| {
            tracing::warn!("Redis connection failed (caching disabled): {}", e);
            e
        });

    let framework = Arc::new(framework::FrameworkData::load(&config.framework_data_path)?);
    let mut schema_builder = graphql::build_schema_builder(pool.clone(), Arc::clone(&framework), config.clone());
    if let Ok(conn) = redis_conn {
        tracing::info!("Redis connected — score caching enabled");
        schema_builder = schema_builder.data(conn);
    } else {
        tracing::warn!("Running without Redis — score caching disabled");
    }
    let schema = schema_builder.finish();

    let bind_addr = ("0.0.0.0", config.port);
    println!("Rust backend listening on http://{}:{}", bind_addr.0, bind_addr.1);

    HttpServer::new(move || {
        App::new()
            .wrap(Logger::default())
            .wrap(
                Cors::default()
                    .allowed_origin(&config.frontend_url)
                    .allowed_methods(vec!["GET", "POST", "OPTIONS"])
                    .allowed_headers(vec![
                        actix_web::http::header::CONTENT_TYPE,
                        actix_web::http::header::AUTHORIZATION,
                        actix_web::http::header::ACCEPT,
                    ])
                    .supports_credentials(),
            )
            .app_data(web::Data::new(schema.clone()))
            .app_data(web::Data::new(config.clone()))
            .app_data(web::Data::new(Arc::clone(&framework)))
            .route("/health", web::get().to(health_handler))
            .route("/graphql", web::get().to(graphql_playground))
            .route("/graphql", web::post().to(graphql_handler))
            .route("/admin/reload-framework", web::post().to(reload_framework_handler))
    })
    .bind(bind_addr)?
    .run()
    .await?;

    Ok(())
}

async fn health_handler(cfg: web::Data<AppConfig>) -> HttpResponse {
    HttpResponse::Ok().json(models::Health {
        status: "ok".to_string(),
        timestamp: models::now_iso(),
        version: "0.1.0-rust".to_string(),
        mode: cfg.app_env.clone(),
    })
}

async fn graphql_playground(config: web::Data<AppConfig>) -> HttpResponse {
    if !config.is_dev() {
        return HttpResponse::NotFound().finish();
    }
    HttpResponse::Ok()
        .content_type("text/html; charset=utf-8")
        .body(playground_source(GraphQLPlaygroundConfig::new("/graphql")))
}

async fn graphql_handler(
    schema: web::Data<graphql::AppSchema>,
    config: web::Data<AppConfig>,
    req: HttpRequest,
    gql_req: GraphQLRequest,
) -> GraphQLResponse {
    match auth::extract_user(&req, &config).await {
        Ok(user) => schema.execute(gql_req.into_inner().data(user)).await.into(),
        Err(err) => {
            let response = async_graphql::Response::from_errors(vec![async_graphql::ServerError::new(
                err.to_string(),
                None,
            )]);
            response.into()
        }
    }
}

async fn reload_framework_handler(
    framework: web::Data<Arc<framework::FrameworkData>>,
    config: web::Data<AppConfig>,
) -> HttpResponse {
    match framework.reload(&config.framework_data_path) {
        Ok(()) => HttpResponse::Ok().json(serde_json::json!({
            "reloaded": true,
            "timestamp": crate::models::now_iso(),
        })),
        Err(e) => HttpResponse::InternalServerError().json(serde_json::json!({
            "reloaded": false,
            "error": e.to_string(),
        })),
    }
}
