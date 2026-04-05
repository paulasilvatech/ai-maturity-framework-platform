---
title: "Phase 3 — Clarification Answers for Client Platform SDD"
description: "Definitive answers to the 16 architecture clarification questions for Sub-Project 1"
author: "Paula Silva"
date: "2026-04-03"
version: "1.0.0"
status: "review"
tags: ["sdd", "architecture", "client-platform", "sub-project-1"]
---

# Phase 3 — Respostas às Perguntas de Esclarecimento

> Respostas definitivas para guiar o design da arquitetura do Sub-Projeto 1 (Client Platform Core).

## Change Log

| Version | Date       | Author      | Changes         |
|---------|------------|-------------|-----------------|
| 1.0.0   | 2026-04-03 | Paula Silva | Initial answers |

---

## A. Hierarquia e Multi-Tenancy

### 1. Engagement vs Assessment

**Sim, existe uma camada intermediária.** O modelo é: `Customer > Engagement > Assessment(s)`.

- **Engagement** = o projeto/contrato de consultoria. Representa "a Microsoft está fazendo um AI Maturity Assessment com a Contoso em Q1 FY26". Tem metadata própria: facilitador responsável, datas de início/fim planejadas, status geral, e notas executivas.
- **Assessment** = uma execução completa do framework (com suas 6 sessões e 171 questões). Um Engagement pode ter múltiplos assessments:
  - **Caso típico:** 1 Engagement = 1 Assessment (avaliação consolidada da organização).
  - **Caso enterprise:** 1 Engagement = N Assessments — um assessment geral (org-wide) + assessments por área (ex: "Platform Team", "Mobile Team", "Data Engineering"). Cada um é uma instância independente com suas próprias respostas e scores.
  - **Caso re-assessment:** Após 6 meses, o mesmo Engagement pode ter um segundo assessment para medir evolução (comparison view).

**Impacto no schema:** Criar tabela `engagements` com FK para `customers`. A tabela `assessments` ganha FK para `engagements` (em vez de diretamente para `customers`). Manter FK indireta para `customers` via JOIN para facilitar queries.

### 2. Multi-area Assessments

**Cada área responde as mesmas 171 questões independentemente.** Não é subconjunto.

- O score de cada área é calculado **separadamente** usando a mesma fórmula SUMPRODUCT.
- O Engagement produz uma **consolidated view** que agrega os assessments das áreas — isso é uma *view calculada*, não um assessment separado. A consolidação usa **média ponderada por número de desenvolvedores** de cada área (campo `total_developers` já existe no modelo).
- Isso permite comparação cross-area: "O Platform Team está em L3 em CI/CD, mas o Mobile Team está em L1" — que é o principal valor do multi-area assessment.

**Impacto no schema:** Assessment ganha campo `scope` (enum: `organization`, `team`, `department`) e `scope_name` (texto livre: "Platform Team"). A consolidated view é calculada on-the-fly no scoring engine, não persiste como assessment separado.

### 3. Multi-tenancy e Deployment Model

**Multi-tenant, com dois modos de deploy: Azure (produção) e Docker local (demo/dev/offline).**

A plataforma precisa funcionar em dois cenários:

**Modo 1 — Azure (produção):**
- Um único deploy multi-tenant serve múltiplos clientes.
- É a ferramenta interna da Microsoft (GBB/CSA teams). Nós fazemos o assessment *com* o cliente.
- O isolamento de dados é por `customer_id` — cada customer só vê seus próprios assessments (o role `customer` no auth já faz isso).
- Os roles `admin`, `facilitator`, `viewer` são roles Microsoft internos que veem todos os clientes.
- Infraestrutura: Azure Container Apps + PostgreSQL Flexible Server + Azure Blob Storage (definida em `.infra/main.bicep`, deploy via `azd up`).
- Row-level filtering por `customer_id` é suficiente para o volume esperado (~50-200 clientes ativos). Não precisa de schemas separados.

**Modo 2 — Docker local (demo/offline/dev):**
- Um `docker compose up` sobe tudo localmente: PostgreSQL, Rust backend, Next.js frontend, Python report service, e Azurite (emulador Azure Blob).
- Útil para: demos em clientes sem internet confiável, desenvolvimento local, workshops presenciais, ambientes air-gapped.
- Funciona single-tenant ou multi-tenant — mesma aplicação, mesmo código. A diferença é só a infraestrutura por baixo.
- Auth em modo local: pode desligar Azure Entra ID e usar o dev-mode já existente (`APP_ENV=development` retorna um admin mock), ou usar um IdP local leve (como Keycloak em Docker) para simular roles.

**Impacto no design — abstração de serviços externos:**

Para suportar os dois modos, serviços externos precisam de uma camada de abstração (trait/interface em Rust):

| Serviço | Azure (prod) | Docker local |
|---------|-------------|-------------|
| **Object Storage** | Azure Blob Storage | Azurite (emulador local, mesma SDK) |
| **Database** | PostgreSQL Flexible Server | PostgreSQL em Docker (já funciona hoje) |
| **Auth/IdP** | Microsoft Entra ID (JWT) | Dev-mode mock OU Keycloak em Docker |
| **Report Service** | Python container no Azure Container Apps | Python container no Docker Compose |

A boa notícia: a SDK do Azure Blob (`azure_storage_blobs`) já suporta Azurite transparentemente — basta trocar a connection string. Para auth, o switch `APP_ENV=development` já existe. O impacto real é garantir que **nenhum serviço tenha hardcoded dependency no Azure** — tudo via variáveis de ambiente no `.env`.

**Docker Compose completo (target):**

```yaml
services:
  postgres:
    image: postgres:16
    ports: ["5432:5432"]
    environment:
      POSTGRES_DB: ai_maturity_db
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres

  azurite:
    image: mcr.microsoft.com/azure-storage/azurite
    ports: ["10000:10000", "10001:10001"]  # Blob + Queue

  backend:
    build: ./app/src/backend-rust
    ports: ["3001:3001"]
    depends_on: [postgres, azurite]
    environment:
      APP_ENV: development
      DATABASE_URL: postgres://postgres:postgres@postgres:5432/ai_maturity_db
      BLOB_CONNECTION_STRING: "UseDevelopmentStorage=true"

  report-service:
    build: ./app/src/report-service
    ports: ["3002:3002"]
    depends_on: [backend]

  frontend:
    build: ./app/src/frontend
    ports: ["3000:3000"]
    depends_on: [backend]
    environment:
      NEXT_PUBLIC_API_URL: http://localhost:3001
```

---

## B. Scoring Engine — Gaps para Resolver

### 4. Half-points (0.5)

**Mudar `selected_level` para `f64` em todo o sistema.** Não apenas para override manual.

- **Razão:** Na prática, durante assessments reais, é comum encontrar organizações "entre níveis". Ex: "Eles têm CI automatizado (L2) mas o deployment ainda é manual (L1)" → o facilitador marca 1.5 para aquela questão.
- O formulário de resposta deve oferecer os valores inteiros como opções primárias (0, 1, 2, 3, 4) com a possibilidade de ajuste fino em incrementos de 0.5 (0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4).
- A fórmula SUMPRODUCT já funciona com `f64` — o `scoring.rs` atual faz `r.selected_level as f64` na linha 48. A mudança é no tipo do campo no modelo e no input GraphQL.

**Impacto:** `SubmitResponseInput.selected_level: i32 → f64`, `AssessmentResponse.selected_level: i32 → f64`, `QuestionScore.selected_level: i32 → f64`. Migration SQL: `ALTER COLUMN` nos campos JSONB ou na tabela normalizada.

### 5. PE Readiness Score

**Filtrar por questões com `pe: true`, não por capabilities inteiras.**

- O PE Readiness Score usa a **mesma fórmula SUMPRODUCT**, mas filtrando apenas as questões que têm `pe: true` no `scoring-criteria.json`.
- O cálculo produz um score paralelo (0-4) com seu próprio maturity level, independente do overall score.
- Capabilities inteiras não são marcadas como PE ou não-PE — a granularidade é por questão. Uma capability como "CI/CD Pipeline" pode ter 4 questões onde 2 são PE-relevant e 2 não.
- No output, o PE Readiness Score aparece como um score adicional ao lado do overall score, com breakdown por pillar (PE score per pillar).

**Impacto:** Adicionar função `calculate_pe_scores()` no `scoring.rs` que reutiliza a lógica existente mas filtra `responses` onde a questão correspondente tem `pe: true`. Retornar como campo adicional em `AssessmentScores`.

### 6. Gap Prioritization (P0-P3)

**Fórmula baseada em capability weight × gap size, com thresholds definidos:**

A priorização combina dois fatores: quão grande é o gap E quão importante é a capability.

```
priority_score = capability_weight × (target_level - current_score)
```

Onde `capability_weight` já existe no framework (2 = medium, 3 = high priority).

Classificação por thresholds do `priority_score`:

| Priority | Priority Score | Significado |
|----------|---------------|-------------|
| **P0 — Critical** | ≥ 6.0 | Gap grande em capability de alto peso (ex: weight 3 × gap 2.0+) |
| **P1 — High** | 4.0 – 5.9 | Gap significativo ou capability importante |
| **P2 — Medium** | 2.0 – 3.9 | Gap moderado |
| **P3 — Low** | < 2.0 | Gap pequeno ou capability de baixo peso |

Adicionalmente, o facilitador pode fazer **override manual** da prioridade (ex: mudar um P2 para P0 por razão de negócio). Quando há override, o sistema mantém ambos: `calculated_priority` e `manual_priority`, e exibe o manual com indicação visual de que foi sobrescrito.

### 7. Target Levels

**O facilitador define por capability, com default inteligente.**

- **Default:** L3 (AI-Optimized) para todas as capabilities. É o nível que representa "maturidade sólida sem exigir bleeding edge".
- **Override por capability:** Na Session 5 (Scoring & Gap Analysis), o facilitador pode ajustar o target de cada capability individualmente. Ex: "Para esta fintech, Security & Governance precisa ser L4, mas Application Modernization pode ser L2 porque não é prioridade agora."
- **Override por strategy:** Quando o facilitador seleciona Strategies (S1-S7) como relevantes para o cliente, o sistema sugere automaticamente targets baseados nas `capabilities_impacted` de cada strategy. As strategies que têm `trigger_conditions` ativadas pelo score atual elevam o target das capabilities impactadas para L3 ou L4.
- O target é persistido por assessment (não global) — cada cliente/assessment pode ter targets diferentes.

**Impacto:** Novo campo no modelo: `capability_targets: Vec<CapabilityTarget>` no Assessment, onde `CapabilityTarget = { capability_id, target_level, source: "default" | "manual" | "strategy" }`.

---

## C. Roles e Workflow

### 8. Respondente vs Assessment Lead

**Respondente (role: `customer`):**

- **Pode:** Preencher formulários (submeter respostas às questões), fazer upload de evidências (arquivos + texto), ver progresso próprio (quais sessões completou, % de questões respondidas).
- **Não pode:** Ver scores (parciais ou finais), ver respostas de outras áreas/equipes, alterar configurações do assessment.
- **Razão:** Mostrar scores parciais durante o preenchimento pode criar viés ("estamos baixo em CI/CD, vou responder mais alto"). Os scores são revelados na Session 5 pelo facilitador como parte do review conjunto.

**Assessment Lead (novo role, subconjunto de `customer`):**

- É o ponto de contato do lado do cliente. Pode ver o progresso de todos os respondentes da sua organização (quem respondeu o quê), mas **não vê scores** até a Session 5.
- Pode ser o mesmo que o Respondente (em assessments pequenos, uma pessoa acumula os dois papéis).

### 9. Assessment Lead — Review Flow (Session 5)

**Sim, o Assessment Lead (junto com o facilitador) pode ajustar scores individuais.**

O fluxo é:

1. **Auto-calculate:** O sistema calcula scores automaticamente via SUMPRODUCT (como hoje).
2. **Review conjunto:** Facilitador e Assessment Lead revisam os scores em sessão ao vivo.
3. **Override com justificativa:** O facilitador pode ajustar qualquer score de questão individual. Cada override é registrado como:
   ```
   { question_id, original_score: 2.0, adjusted_score: 3.0, justification: "Evidência adicional apresentada na sessão", adjusted_by: "facilitator@microsoft.com", adjusted_at: "2026-04-03T..." }
   ```
4. **Score Justification Document:** O documento **não é invalidado** — ele mostra **ambos**: o score calculado pela fórmula E o score ajustado com a justificativa. Formato: "Capability X: Calculated Score 2.3 → Adjusted Score 3.0 (Razão: ...)". Isso dá transparência total.
5. **Recalculate:** Após todos os overrides, o sistema recalcula os pillar scores e overall score usando os valores ajustados.

**Impacto:** `AssessmentResponse` ganha campos: `original_level: f64` (preserva o valor original), `adjusted_by: Option<String>`, `adjustment_reason: Option<String>`. Se `adjusted_by` é `None`, não houve override.

### 10. Admin Role — Framework Customization

**Framework customization é exclusivo da Admin Platform (Sub-Projeto 4).**

- Na Client Platform (Sub-Projeto 1), o framework é read-only. Facilitadores e Admins usam o framework como está definido no `scoring-criteria.json`.
- A única "customização" permitida na Client Platform é ajustar **targets** por capability (Pergunta 7) e fazer **overrides** de scores individuais (Pergunta 9). Isso não é customização do framework — é customização do assessment.
- Adicionar/remover questões, mudar pesos de capabilities, editar thresholds de maturity levels — tudo isso é Sub-Projeto 4.
- **Razão:** Separar concerns. Se cada facilitador pudesse mudar o framework, os scores não seriam comparáveis entre clientes. O framework é o "padrão" e precisa ser governado centralmente.

---

## D. Evidence & Storage

### 11. Evidence Upload

**Tipos de arquivo aceitos:**

- **Documentos:** PDF, DOCX, XLSX, PPTX
- **Imagens:** PNG, JPG, GIF (screenshots)
- **Dados:** CSV, JSON
- **Links:** URLs externas (SharePoint, GitHub repos, dashboards)

**Limites:**
- Tamanho máximo por arquivo: **25 MB**
- Máximo de arquivos por questão: **5**
- Tamanho máximo total por assessment: **500 MB**

**Storage: Azure Blob Storage (prod) + Azurite (local)**, não MinIO.
- Em produção (Azure): Azure Blob Storage nativo, já alinhado com a infra Bicep existente.
- Em Docker local: **Azurite** (emulador oficial da Microsoft, imagem `mcr.microsoft.com/azure-storage/azurite`). Usa a mesma SDK do Azure Blob — basta trocar a connection string para `UseDevelopmentStorage=true`. Zero mudança de código entre os dois modos.
- MinIO foi descartado porque adicionaria uma segunda SDK/API (S3-compatible) sem necessidade — Azurite dá paridade total com Azure Blob.
- Cada arquivo fica em: `{customer_id}/{engagement_id}/{assessment_id}/{question_id}/{filename}`

### 12. Evidence por Questão ou por Capability?

**Por questão, mantendo o modelo atual — mas expandido para suportar arquivos + texto.**

O modelo atual tem `evidence: Option<String>` (texto livre). O novo modelo:

```rust
pub struct QuestionEvidence {
    pub text: Option<String>,           // Texto livre (mantém compatibilidade)
    pub files: Vec<EvidenceFile>,       // Novos uploads
    pub links: Vec<EvidenceLink>,       // URLs externas
}

pub struct EvidenceFile {
    pub file_id: String,                // UUID
    pub filename: String,               // Original filename
    pub content_type: String,           // MIME type
    pub size_bytes: i64,
    pub blob_path: String,              // Path no Azure Blob
    pub uploaded_by: String,
    pub uploaded_at: String,
}

pub struct EvidenceLink {
    pub url: String,
    pub title: Option<String>,
    pub added_by: String,
    pub added_at: String,
}
```

**Razão para granularidade por questão:** Durante o assessment, o facilitador precisa validar a evidência de cada resposta individualmente. "Você disse que tem 80% de code coverage — me mostra o report." Se fosse por capability, não seria claro qual evidência justifica qual resposta.

---

## E. Stack e API Boundaries

### 13. Python FastAPI — Papel Exato

**Python tem dois papéis, ambos como serviços internos separados do Rust:**

1. **Report Generation (Sub-Projeto 1):** Geração de PDF/DOCX para os deliverables do assessment (Score Justification Document, Gap Analysis Report, Roadmap). Usar Python com `python-docx` + `WeasyPrint` é vastamente mais produtivo que fazer isso em Rust. O Rust chama o Python service via HTTP interno.

2. **AI Agents (Sub-Projeto 3):** Os agents de análise automática, recomendação de roadmap, e insights comparativos. Usa LangChain/LangGraph ou similar com Azure OpenAI. Este é um serviço completamente separado.

**O Rust faz:** Todo o core business logic — assessments, scoring, auth, CRUD, framework data, GraphQL API pública. O Rust é o **backend principal** e o **API gateway** para o frontend.

**O Python NÃO faz:** Nenhuma lógica de negócio core. Ele recebe dados já calculados do Rust e transforma em documentos ou análises AI.

### 14. API Gateway

**Rust é o único GraphQL endpoint público. Python fica como serviço interno (REST).**

```
Frontend → Rust (GraphQL, porta 3001) → PostgreSQL
                ↓ (HTTP interno)
            Python Report Service (REST, porta 3002) → Azure Blob (PDFs)
            Python AI Agent Service (REST, porta 3003) → Azure OpenAI
```

- O frontend **nunca** chama Python diretamente.
- O Rust expõe mutations como `generateReport(assessmentId, reportType)` que internamente chamam o Python service.
- O Python services são stateless — recebem dados, geram output, retornam. Não acessam o banco diretamente (recebem tudo do Rust via request body).
- Comunicação interna: REST simples (não precisa de GraphQL entre serviços internos).
- Em Docker Compose (local), os Python services ficam na mesma network interna. No Azure, ficam como containers separados no Azure Container Apps com ingress interno.
- A topologia é idêntica nos dois modos — a única diferença é a infra subjacente (Docker network vs Azure Container Apps internal ingress).

---

## F. Decisões de Design Críticas

### 15. JSONB vs Normalizado

**Normalizar para tabelas separadas.** Este é o momento certo para fazer a migração.

**Razão principal:** Cross-area comparisons são o killer feature do multi-area assessment, e queries JSONB para isso são dolorosas e lentas.

**Plano de migração:**

| Tabela Atual | Migra Para |
|---|---|
| `assessments.responses` (JSONB) | `assessment_responses` (tabela normalizada) |
| `assessments.scores` (JSONB) | `assessment_scores` + `capability_scores` + `question_scores` (tabelas normalizadas) |
| `assessments.sessions` (JSONB) | `assessment_sessions` (tabela normalizada) |

**Schema normalizado proposto:**

```sql
-- Novo
CREATE TABLE engagements (
    id UUID PRIMARY KEY,
    customer_id UUID REFERENCES customers(id),
    facilitator_id TEXT NOT NULL,
    status TEXT DEFAULT 'active',
    started_at TIMESTAMPTZ,
    target_completion TIMESTAMPTZ,
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Refatorado
CREATE TABLE assessments (
    id UUID PRIMARY KEY,
    engagement_id UUID REFERENCES engagements(id),
    version TEXT DEFAULT '1.0',
    status TEXT DEFAULT 'draft',
    scope TEXT DEFAULT 'organization',  -- organization | team | department
    scope_name TEXT,                     -- "Platform Team"
    current_session INT DEFAULT 1,
    overall_score DOUBLE PRECISION,
    overall_level TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    completed_at TIMESTAMPTZ
);

CREATE TABLE assessment_sessions (
    id UUID PRIMARY KEY,
    assessment_id UUID REFERENCES assessments(id),
    session_number INT NOT NULL,
    name TEXT NOT NULL,
    status TEXT DEFAULT 'not-started',
    scheduled_date TIMESTAMPTZ,
    completed_date TIMESTAMPTZ,
    notes TEXT
);

CREATE TABLE assessment_responses (
    id UUID PRIMARY KEY,
    assessment_id UUID REFERENCES assessments(id),
    question_id TEXT NOT NULL,
    pillar INT NOT NULL,
    capability TEXT NOT NULL,
    selected_level DOUBLE PRECISION NOT NULL,  -- f64 para half-points
    original_level DOUBLE PRECISION,           -- Para tracking de overrides
    evidence_text TEXT,
    adjustment_reason TEXT,
    adjusted_by TEXT,
    answered_by TEXT,
    answered_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(assessment_id, question_id)
);

CREATE TABLE assessment_evidence_files (
    id UUID PRIMARY KEY,
    response_id UUID REFERENCES assessment_responses(id),
    filename TEXT NOT NULL,
    content_type TEXT NOT NULL,
    size_bytes BIGINT NOT NULL,
    blob_path TEXT NOT NULL,
    uploaded_by TEXT NOT NULL,
    uploaded_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE capability_targets (
    id UUID PRIMARY KEY,
    assessment_id UUID REFERENCES assessments(id),
    capability_id TEXT NOT NULL,
    target_level DOUBLE PRECISION NOT NULL DEFAULT 3.0,
    source TEXT DEFAULT 'default',  -- default | manual | strategy
    set_by TEXT,
    UNIQUE(assessment_id, capability_id)
);
```

**Benefícios imediatos:**
- `SELECT * FROM assessment_responses WHERE capability = 'ci_cd' AND assessment_id IN (...)` — cross-area comparison trivial
- Índices SQL em `pillar`, `capability`, `selected_level` para queries analíticas
- Foreign keys reais para integridade referencial
- Migração dos dados JSONB existentes via migration script (one-time)

**O que mantém JSONB:** Nada dos dados core. Mas campos como `notes` e `account_team` no customer podem continuar como estão (são metadata simples, não consultados analiticamente).

### 16. Framework Hot-Reload

**Hot-reload é necessário, mas com cache inteligente — não file-watching.**

O modelo proposto:

1. **Database como source of truth:** Em vez de carregar `scoring-criteria.json` do disco, armazenar o framework no PostgreSQL (tabelas `framework_versions`, `framework_questions`, `framework_capabilities`). Isso é pré-requisito para o Sub-Projeto 4 (Admin Platform) de qualquer forma.
2. **In-memory cache com TTL:** O Rust carrega o framework na memória (como hoje com `Arc<FrameworkData>`), mas com refresh periódico. Sugestão: TTL de 5 minutos — a cada 5 min o server verifica se há versão nova no banco.
3. **Sem restart necessário:** Quando o Admin atualiza o framework via Sub-Projeto 4, ele cria uma nova versão no banco. O próximo refresh do cache pega a versão nova.
4. **Versionamento:** Cada assessment é vinculado a uma `framework_version`. Assessments em andamento continuam usando a versão com que foram criados (não mudam no meio). Assessments novos usam a versão mais recente.

**Para o Sub-Projeto 1 (agora):** Manter o `scoring-criteria.json` carregado no startup (como está). Adicionar um endpoint `POST /admin/reload-framework` que recarrega o JSON sem reiniciar o servidor. Isso é suficiente para a fase atual. A migração para banco de dados vem no Sub-Projeto 4.

---

## Resumo de Impactos no Schema

| Decisão | Impacto |
|---------|---------|
| Engagement layer | Nova tabela `engagements`, FK em `assessments` |
| Multi-area | Campos `scope` e `scope_name` em `assessments` |
| Half-points | `selected_level` muda de `i32` para `f64` everywhere |
| PE Readiness | Nova função no scoring engine, novo campo no output |
| Gap Prioritization | Calculado on-the-fly, capability_targets persistidos |
| Normalização | 5 novas tabelas, migration de dados JSONB |
| Evidence files | Nova tabela `assessment_evidence_files`, Azure Blob / Azurite |
| Dual deployment | Docker Compose completo (5 services) + abstração via env vars |
| Framework reload | Endpoint admin novo, futuro: framework no banco |

---

## Prioridade de Implementação Sugerida

1. **Primeiro:** Normalização do schema (15) — é pré-requisito para quase tudo
2. **Segundo:** Engagement layer (1) + Multi-area (2) + Scope fields
3. **Terceiro:** Half-points (4) + Targets (7) — habilita o scoring completo
4. **Quarto:** PE Readiness (5) + Gap Prioritization (6)
5. **Quinto:** Evidence upload (11, 12) + Azure Blob
6. **Sexto:** Report generation via Python (13, 14)
7. **Por último:** Hot-reload (16) — funcional com workaround por agora

---

## G. Requisitos Funcionais (além das 16 perguntas)

As perguntas de esclarecimento cobriram as ambiguidades arquiteturais. Abaixo estão os requisitos funcionais que **não foram cobertos** mas são necessários para o SDD.

### FR-01: Assessment Lifecycle Completo

O assessment segue um state machine com transições controladas:

```
draft → in_progress → scoring → review → completed → archived
                ↑                   |
                +------- reopened --+
```

- **draft:** Assessment criado, nenhuma resposta submetida. Pode ser deletado.
- **in_progress:** Pelo menos uma resposta submetida. Sessions podem estar em qualquer estado.
- **scoring:** Todas as 6 sessões completadas (ou marcadas como skip). Auto-calculate dispara automaticamente.
- **review:** Scores calculados, Assessment Lead e Facilitador revisam juntos (Session 5). Overrides acontecem aqui.
- **completed:** Scores finalizados, reports gerados, entregues ao cliente.
- **archived:** Assessment antigo, mantido para histórico e comparação.
- **reopened:** Um assessment `completed` pode ser reaberto pelo facilitador (com justificativa) para correções. Gera audit log entry.

### FR-02: Consolidated View (Multi-Area)

Quando um Engagement tem múltiplos assessments (multi-area), o sistema deve gerar uma consolidated view que:

- Calcula a média ponderada dos scores de cada área, ponderada por `total_developers` de cada assessment scope.
- Produz um heatmap cross-area: linhas = capabilities, colunas = áreas/equipes, células = score (com cor L0-L4).
- Identifica gaps de dispersão: capabilities onde a diferença entre a área com maior score e menor score é > 1.5 nível (indica desalinhamento organizacional).
- A consolidated view é **calculada on-the-fly** (não persistida como assessment). Pode ser exportada como report.

### FR-03: Report Generation

O sistema deve gerar 4 tipos de report, todos via Python Report Service:

| Report | Formato | Quando | Conteúdo |
|--------|---------|--------|----------|
| **Score Justification** | PDF + DOCX | Após Session 5 (review) | Scores por capability com fórmula, evidências citadas, overrides justificados |
| **Gap Analysis** | PDF + DOCX | Após Session 5 | Gaps prioritizados (P0-P3), targets vs current, heatmap visual |
| **Roadmap** | PDF + DOCX + PPTX | Após Session 6 | Strategies recomendadas (S1-S7), timeline por fase, quick wins vs strategic |
| **Executive Summary** | PDF + PPTX | Após Session 6 | 2-3 páginas, overall score, top 5 gaps, 3 estratégias prioritárias |

Todos os reports devem ser gerados em **3 idiomas**: en, es, pt-br (conforme idioma do assessment).

### FR-04: Session Scheduling e Notificações

- O facilitador pode agendar cada sessão com data/hora (`scheduled_date` já existe no modelo).
- O sistema envia **email de lembrete** 24h antes da sessão agendada (via SendGrid ou Azure Communication Services).
- O Assessment Lead recebe notificação quando uma sessão é marcada como concluída.
- O facilitador recebe notificação quando todos os respondentes completaram suas respostas para uma sessão.

### FR-05: Assessment Comparison (Re-Assessment)

Quando um Engagement tem assessments de períodos diferentes (baseline vs re-assessment):

- O sistema mostra uma **comparison view**: delta por capability (↑ +0.8, ↓ -0.3, → 0).
- Calcula improvement rate: `(new_score - old_score) / time_elapsed_months`.
- Destaca capabilities que regrediram (delta negativo) com flag de atenção.
- Gera um **Progress Report** mostrando evolução visual (radar chart before/after).

### FR-06: Audit Trail

Toda ação significativa deve ser registrada em uma tabela `audit_log`:

```sql
CREATE TABLE audit_log (
    id UUID PRIMARY KEY,
    entity_type TEXT NOT NULL,      -- 'assessment', 'response', 'customer', 'engagement'
    entity_id UUID NOT NULL,
    action TEXT NOT NULL,           -- 'created', 'updated', 'deleted', 'score_override', 'status_change', 'reopened'
    actor_email TEXT NOT NULL,
    actor_role TEXT NOT NULL,
    details JSONB,                  -- Payload com old/new values
    created_at TIMESTAMPTZ DEFAULT NOW()
);
```

Eventos auditados: criação/edição de customer, mudança de status de assessment, submit de respostas, score overrides, geração de reports, reopen de assessment, deleção de qualquer entidade.

### FR-07: Dashboard Facilitador

O dashboard principal (role: facilitator) deve mostrar:

- **Pipeline view:** Assessments agrupados por status (draft / in_progress / review / completed), estilo Kanban.
- **Calendar view:** Sessões agendadas nos próximos 30 dias.
- **Métricas globais:** Total de assessments completados, average maturity score across customers, distribuição por maturity level (gráfico de barras).
- **Alertas:** Assessments parados há > 30 dias em `in_progress`, sessões agendadas sem confirmação.

### FR-08: Dashboard Cliente (Assessment Lead)

O dashboard do cliente (role: customer) deve mostrar:

- Progresso do assessment atual: % de questões respondidas, sessões completadas vs pendentes.
- Quando em `completed`: scores finais, reports para download, comparison com assessment anterior (se existir).
- **Não mostra:** Scores parciais durante preenchimento, dados de outros clientes, configurações do framework.

### FR-09: Busca e Filtros

- Busca por customer name, industry, region, account manager.
- Filtros em assessments: por status, por maturity level range, por date range, por facilitador.
- Filtros analíticos: "mostre todos os customers com score < L2 em Security & Governance" (query normalizada).

### FR-10: Export de Dados

- Export de assessment completo como JSON (para backup ou integração externa).
- Export de scores como CSV (para análise em Excel/Power BI).
- Export de responses raw como CSV (para análise detalhada).
- Bulk export: todos os assessments de um customer ou engagement.

---

## H. Requisitos Não-Funcionais

### NFR-01: Performance

| Métrica | Target Azure | Target Docker Local |
|---------|-------------|-------------------|
| API response (queries simples) | < 50ms p95 | < 100ms p95 |
| API response (scoring calculation) | < 200ms p95 | < 500ms p95 |
| Report generation (PDF) | < 10s | < 15s |
| Page load (frontend, cached) | < 1s | < 2s |
| Concurrent users | 50 simultâneos | 5 simultâneos |
| Database queries | < 20ms p95 | < 50ms p95 |

### NFR-02: Escalabilidade

- **Horizontal:** O Rust backend é stateless (exceto framework cache em memória). Pode escalar para N réplicas no Azure Container Apps com load balancer.
- **Database:** PostgreSQL Flexible Server com read replicas para queries analíticas pesadas (cross-customer dashboards).
- **Capacidade projetada:** 500 customers, 2.000 assessments, 340.000 responses (2.000 × 171), 1TB de evidências no Blob Storage.
- **Docker local:** Não precisa escalar — é para uso single-user ou demo (< 10 customers).

### NFR-03: Disponibilidade e Resiliência

| Métrica | Target |
|---------|--------|
| Uptime (Azure) | 99.5% (≈ 44h downtime/ano) |
| RTO (Recovery Time Objective) | 4 horas |
| RPO (Recovery Point Objective) | 1 hora (backups PostgreSQL a cada hora) |
| Backup retention | 30 dias |

- **Azure:** PostgreSQL Flexible Server com geo-redundant backup habilitado. Azure Container Apps com auto-restart on failure.
- **Docker local:** Sem SLA. Backup é responsabilidade do usuário (volume mount do PostgreSQL).
- **Graceful degradation:** Se o Python Report Service estiver down, o assessment continua funcionando normalmente — a geração de reports fica enfileirada para retry.

### NFR-04: Segurança

**Autenticação e Autorização:**
- Azure: Microsoft Entra ID com JWT tokens (já implementado).
- Docker local: Dev-mode mock ou Keycloak opcional.
- Session timeout: 60 minutos de inatividade.
- MFA: Delegado ao Entra ID (obrigatório para accounts Microsoft internos).

**Dados em trânsito:**
- HTTPS/TLS 1.2+ obrigatório em produção (terminado no Azure Container Apps ingress).
- Docker local: HTTP ok para dev (HTTPS opcional via reverse proxy).

**Dados em repouso:**
- PostgreSQL: Encrypted at rest (Azure-managed keys, habilitado por default no Flexible Server).
- Azure Blob Storage: Encrypted at rest (Azure-managed keys).
- Docker local: Sem encryption at rest por default (volume Docker).

**Dados sensíveis:**
- PII: `contact_name`, `contact_email`, `account_team` no customer. Não logar esses campos em application logs.
- Credentials: Nunca armazenar secrets no código. Usar Azure Key Vault (prod) ou `.env` (local).
- Evidence files: Sanitizar filenames no upload (prevenir path traversal). Scan antivirus opcional no Azure Blob (via Defender for Storage).

**Rate limiting:**
- API pública: 100 requests/min por usuário autenticado.
- Upload de evidências: 10 uploads/min por usuário.
- Report generation: 5 reports/min por facilitador.

### NFR-05: Observabilidade

**Logging (estruturado, JSON):**
- Níveis: ERROR, WARN, INFO, DEBUG.
- Campos obrigatórios: timestamp, request_id, user_email, action, duration_ms.
- **Não logar:** PII (nomes, emails em nível INFO), tokens JWT, conteúdo de evidências.
- Azure: Application Insights + Log Analytics (já configurado no Bicep).
- Docker local: stdout/stderr (visualizável via `docker compose logs`).

**Métricas:**
- Request latency (p50, p95, p99) por endpoint.
- Error rate por endpoint.
- Active assessments count.
- Report generation queue depth.
- Database connection pool utilization.

**Health checks:**
- `GET /health` — já existe. Expandir para checar: database connectivity, framework data loaded, blob storage reachable, Python service reachable.
- Container Apps / Docker healthcheck baseado nesse endpoint.

**Alerting (Azure only):**
- Error rate > 5% por 5 minutos → alert ao team.
- API latency p95 > 500ms por 10 minutos → alert.
- Database CPU > 80% por 15 minutos → alert.
- Disk usage > 85% → alert.

### NFR-06: Data Retention e Compliance

- **Assessment data:** Retido indefinidamente enquanto o customer existir. Quando customer é deletado, assessments são soft-deleted (marcados `archived`, dados anonimizados após 90 dias).
- **Audit logs:** Retidos por 2 anos (compliance).
- **Evidence files:** Retidos enquanto o assessment existir. Bulk delete quando assessment é arquivado e purgado.
- **Database backups:** 30 dias (Azure), manual (Docker local).
- **GDPR/LGPD:** O sistema deve suportar "right to deletion" — endpoint para anonimizar todos os dados de um customer (substituir PII por hashes). Assessment scores podem ser retidos em formato anonimizado para métricas agregadas.

### NFR-07: Localização (i18n)

- **UI:** Três idiomas: English (en), Español (es), Português Brasil (pt-br).
- **Framework content:** Questões e descrições de capabilities nos 3 idiomas (já definido na convenção do projeto).
- **Reports:** Gerados no idioma selecionado pelo facilitador na criação do engagement.
- **Dates/Numbers:** Formatação locale-aware (ex: "1,234.56" em en, "1.234,56" em pt-br).
- **RTL:** Fora de escopo (sem idiomas RTL planejados).

### NFR-08: Acessibilidade (a11y)

- Frontend deve atingir **WCAG 2.1 AA** compliance.
- Navegação completa por teclado.
- Contraste mínimo 4.5:1 para texto, 3:1 para UI components.
- Screen reader compatibility (aria labels em todos os form fields e charts).
- Assessment form deve ser preenchível 100% sem mouse.

### NFR-09: Testabilidade

- **Unit tests:** > 80% coverage no scoring engine (Rust). Este é o módulo mais crítico.
- **Integration tests:** GraphQL endpoint tests com banco real (test container).
- **E2E tests:** Playwright para fluxo completo: criar customer → criar engagement → criar assessment → submeter respostas → calcular scores → gerar report.
- **Contract tests:** Schema GraphQL validado contra o frontend (code generation via graphql-codegen).
- **Load tests:** k6 scripts para validar NFR-01 (performance targets).

### NFR-10: DevOps e CI/CD

- **CI:** GitHub Actions. Run on PR: lint (clippy + eslint), type check (tsc), unit tests, integration tests, build Docker images.
- **CD:** `azd up` para deploy Azure. Docker Compose para local.
- **Branching:** trunk-based development com feature flags.
- **Environments:** `development` (local Docker), `staging` (Azure, auto-deploy on merge to main), `production` (Azure, manual approval).
- **Database migrations:** Forward-only via sqlx migrations. Rollback = new migration that undoes changes.
- **Feature flags:** Para funcionalidades em progresso (ex: multi-area, PE readiness). Controlados via env var ou database table.

---

## Resumo: O que faltava além das 16 perguntas

### Funcional

| ID | Requisito | Prioridade |
|----|-----------|-----------|
| FR-01 | Assessment lifecycle state machine | P0 — Core |
| FR-02 | Consolidated view multi-area | P1 — Após multi-area |
| FR-03 | Report generation (4 tipos, 3 idiomas) | P1 — Depende do Python service |
| FR-04 | Session scheduling + notificações | P2 — Nice to have |
| FR-05 | Assessment comparison (re-assessment) | P2 — Após v1 |
| FR-06 | Audit trail | P0 — Necessário para compliance |
| FR-07 | Dashboard facilitador | P0 — É a tela principal |
| FR-08 | Dashboard cliente | P1 — Após auth flow |
| FR-09 | Busca e filtros | P1 — Viabilizado pela normalização |
| FR-10 | Export de dados | P2 — CSV/JSON |

### Não-Funcional

| ID | Requisito | Prioridade |
|----|-----------|-----------|
| NFR-01 | Performance targets | P0 — Define o design |
| NFR-02 | Escalabilidade | P2 — Design for it now, implement later |
| NFR-03 | Disponibilidade e backup | P1 — Infra config |
| NFR-04 | Segurança (TLS, encryption, rate limit) | P0 — Non-negotiable |
| NFR-05 | Observabilidade (logs, metrics, alerts) | P1 — Ops essencial |
| NFR-06 | Data retention e GDPR/LGPD | P1 — Legal requirement |
| NFR-07 | Localização (3 idiomas) | P1 — Já na convenção do projeto |
| NFR-08 | Acessibilidade WCAG 2.1 AA | P2 — Target para v2 |
| NFR-09 | Testabilidade (coverage, E2E, load) | P0 — Quality gate |
| NFR-10 | DevOps e CI/CD | P0 — Foundation |
