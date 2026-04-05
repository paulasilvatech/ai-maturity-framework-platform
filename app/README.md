# App Deployment and Local Run Guide

This app uses:
- **Backend**: Rust + Actix Web + GraphQL (`app/src/backend-rust`)
- **Frontend**: Next.js
- **Database**: PostgreSQL

## Prerequisites

- Node.js 20+
- npm
- Azure Developer CLI (`azd`)
- Azure CLI (`az`)
- Docker (for local PostgreSQL)

## 1) Local development

### Backend setup (Rust + PostgreSQL)

1. Start PostgreSQL:

```bash
cd app/src/backend-rust
docker compose up -d
```

2. Configure Rust backend:

```bash
cd app/src/backend-rust
cp .env.example .env
```

3. Run Rust backend:

```bash
cargo run
```

Backend GraphQL endpoint:
- `http://localhost:3001/graphql`

### Frontend setup

1. Go to `app/src/frontend`
2. Copy `.env.example` to `.env.local`
3. Set `NEXT_PUBLIC_API_URL=http://localhost:3001`
4. Install and run:

```bash
npm install
npm run dev
```

Frontend URL:
- `http://localhost:3000`

## 2) Deploy with AZD

From repository root:

```bash
azd auth login
azd init
azd up
```

`azd` uses:
- `azure.yaml`
- `.infra/main.bicep`
- `.infra/main.parameters.json`

Provisioned resources:
- 1 App Service Plan (shared)
- 1 Backend Web App
- 1 Frontend Web App
- PostgreSQL connection settings provided via AZD environment (set `DATABASE_URL` or `POSTGRES*` values)

## Notes

- GraphQL replaces REST endpoints for app data access.
- Backend implementation is Rust at `app/src/backend-rust`.
- This setup intentionally favors **simplicity and lower cost** (single plan shared by two apps).
