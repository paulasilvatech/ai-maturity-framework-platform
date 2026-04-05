# Deployment Guide — AI Maturity Assessment Platform

## Prerequisites

- Azure subscription with Azure Container Apps enabled
- Azure CLI (`az`) and Azure Developer CLI (`azd`) installed
- Docker (for local development)
- Rust toolchain (for backend development)
- Node.js 20+ (for frontend development)

## Local Development

```bash
# Start all services
docker compose up -d

# Services:
# - PostgreSQL:      localhost:5432
# - Redis:           localhost:6379
# - Azurite (Blob):  localhost:10000
# - Backend (Rust):  localhost:3001
# - Report Service:  localhost:3002
# - AI Agent:        localhost:3003
# - Frontend:        localhost:3000

# Verify health
curl http://localhost:3001/health
curl http://localhost:3002/health
curl http://localhost:3003/health
```

## Azure Production Deployment

### 1. Configure environment

```bash
cp .env.production.example .env
# Edit .env with your Azure credentials
```

### 2. Deploy with Azure Developer CLI

```bash
azd auth login
azd up
```

This provisions: Azure Container Apps, PostgreSQL Flexible Server, Blob Storage, Application Insights.

### 3. Post-deployment checks

```bash
# Verify backend
curl https://your-backend-url/health

# Verify GraphQL
curl -X POST https://your-backend-url/graphql \
  -H "Content-Type: application/json" \
  -d '{"query": "{ health { status version mode } }"}'
```

## Database Migrations

Migrations run automatically on backend startup via `sqlx::migrate!()`.

Current migrations:
- `001_create_customers.sql` — customers table
- `002_create_assessments.sql` — assessments table (original JSONB)
- `003_normalize_and_extend.sql` — normalize to 20+ relational tables
- `004_ai_features.sql` — AI readiness, agent maturity, provenance
- `005_advanced_features.sql` — comparison, ODM values

## Environment Variables

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `APP_ENV` | Yes | `production` | `development` enables auth bypass |
| `PORT` | No | `3001` | Backend HTTP port |
| `DATABASE_URL` | Yes | — | PostgreSQL connection string |
| `REDIS_URL` | No | `redis://localhost:6379` | Redis for caching |
| `AZURE_AD_TENANT_ID` | Yes (prod) | — | Entra ID tenant |
| `AZURE_AD_CLIENT_ID` | Yes (prod) | — | Entra ID app client |
| `JWKS_CACHE_TTL_SECS` | No | `3600` | JWKS key cache duration |
| `BLOB_ENDPOINT` | No | `http://localhost:10000/devstoreaccount1` | Blob storage URL |
| `REPORT_SERVICE_URL` | No | `http://localhost:3002` | Report service URL |
| `INTERNAL_SERVICE_SECRET` | No | `dev-secret` | Service-to-service auth |
| `FRAMEWORK_DATA_PATH` | No | `scoring-criteria.json` | Framework JSON path |
| `FRONTEND_URL` | No | `http://localhost:3000` | CORS allowed origin |

## Security Checklist

- [ ] `APP_ENV` is NOT set to `development`
- [ ] `AZURE_AD_TENANT_ID` and `AZURE_AD_CLIENT_ID` are configured
- [ ] `INTERNAL_SERVICE_SECRET` is a strong random value (not `dev-secret`)
- [ ] HTTPS enabled on all public endpoints
- [ ] GraphQL Playground is disabled (automatic in production)
- [ ] CORS restricted to frontend domain only

## Monitoring

- **Health endpoint:** `GET /health` — checks DB, Blob, Redis, Python services
- **Logs:** Application Insights (Azure) or `docker compose logs` (local)
- **Metrics:** Request latency, error rate, active assessments via Application Insights
