# Issue #2 — Change Plan & Implementation Log

> **Branch:** `issue-2/s2-foundry-competitive-advantages`  
> **Issue title:** [S2] Expand Microsoft Foundry competitive advantages: 11K+ models, XPIA protection, Ring 1 availability vs Bedrock AgentCore  
> **Author of issue:** @Cataldir | **Date:** 2026-02-23

---

## Human-Readable Summary for Reviewers

Strategy S2 (GitHub + Azure AI Foundry + SRE Agent Integration) is the **primary AI platform monetization motion** in the framework. With GCP gaining 2 percentage points of market share in 2025 via Gemini, and AWS releasing Bedrock AgentCore as a competing agent orchestration product, field practitioners urgently need structured, fact-based differentiation materials.

Three gaps exist in the current S2 documentation:

1. **No Foundry competitive comparison**: There is no structured table comparing Azure AI Foundry vs AWS Bedrock AgentCore vs Google Vertex AI Agents. Field teams are improvising these comparisons inconsistently across accounts.

2. **No Ring classification for S2 services**: Unlike S1 (all Ring 1), S2 introduces a Ring 2 service (Azure AI Content Safety). Practitioners need to know this upfront for sovereign/regulated customers to avoid blocking a deal on a phased rollout.

3. **No SRE Agent competitive context**: The SRE Agent billing table exists but there is no comparison against AWS and GCP operational automation equivalents. Customers who have CloudWatch Runbooks or GCP Cloud Operations need a clear articulation of why SRE Agent is differentiated.

4. **No Foundry unified stack narrative**: The "Microsoft Foundry flywheel" — where GitHub Copilot, Agent HQ, Foundry Agent Service, and SRE Agent compose a single coherent AI factory — is not articulated anywhere. This is the most powerful competitive differentiator Microsoft has, and it is absent from the framework.

**What reviewers should validate:**
- The 11,000+ model catalog claim is accurate per the Feb 2026 competitive analysis
- The XPIA (Cross-Prompt Injection Attack) protection claim is correctly attributed to Azure AI Content Safety
- Ring classifications for all S2 services match the internal Azure Service Rings model
- SRE Agent pricing (AAU model) matches the current commercial offer
- Cosmos DB as Ring 0 state persistence is correctly described
- The unified stack narrative does not over-claim on GA status vs. preview flags

---

## Scope of Changes

| # | File | Type | Section | Change Description |
|---|------|------|---------|-------------------|
| 1 | `docs/framework/7-strategies-framework.md` | Core Framework | §5.2 | Add §5.2.5 Azure Service Rings for S2 services |
| 2 | `docs/framework/7-strategies-framework.md` | Core Framework | §5.2 | Add §5.2.6 Competitive comparison: Foundry vs Bedrock AgentCore vs Vertex AI |
| 3 | `docs/framework/7-strategies-framework.md` | Core Framework | §5.2 | Expand §5.2.4 SRE Agent specifics with competitive differentiators |
| 4 | `docs/framework/7-strategies-framework.md` | Core Framework | §5.2 | Add §5.2.7 Microsoft Foundry Unified Stack Narrative |
| 5 | `templates/forms/en/AI_Maturity_Forms_P3_EN_v2.3.md` | Assessment Form | §3.3 & new §3.11 | Add Foundry adoption and agent orchestration questions |
| 6 | `docs/reference/docx-reference-appendix.md` | Reference | §2.3 (or §1.5) | Add cross-reference note for new S2 competitive sections |

---

## File-by-File Detail

---

### Files 1–4 — `docs/framework/7-strategies-framework.md`

**Why this file:** Section 5.2 is the authoritative definition of Strategy S2. All four acceptance criteria from the issue map to new or expanded sub-sections here.

**Where in the file:** New sub-sections §5.2.5 through §5.2.7 are inserted after the existing §5.2.4 (Azure SRE Agent Specifics), before the `---` separator that begins §5.3.

#### §5.2.5 — Azure Service Rings for S2 Services

**What:** A table classifying all S2 services against the Azure Service Rings model (Ring 0–3).

**Why:** S2 introduces the first Ring 2 service in the Maturity path — Azure AI Content Safety. This is critical information for sovereign/regulated customers who must validate ring compliance before procurement. Practitioners who do not know this may face unexpected deal blockers mid-cycle.

**How:** Markdown table (Service | Ring | Implication) with a constrained-deployment guidance callout.

#### §5.2.6 — Competitive Comparison: Foundry vs Bedrock AgentCore vs Vertex AI

**What:** A 12-row comparison table covering model catalog, exclusive models, MCP support, XPIA protection, identity/RBAC, state persistence, multi-agent orchestration, production tracing, VNet isolation, SDK breadth, and GA status.

**Why:** GCP gained 2pp market share in 2025 via Gemini. AWS Bedrock AgentCore is now GA. Without a structured comparison, field teams cannot address competitive objections consistently. The issue explicitly lists the full table to be added.

**How:** Markdown comparison table (12 capabilities × 4 columns) with a brief differentiation narrative and callout on the 80,000+ enterprise adoption fact.

#### §5.2.4 Expansion — SRE Agent Competitive Differentiators

**What:** Expand the existing §5.2.4 table (billing model only) to include a competitive comparison section: Azure SRE Agent vs AWS operational agents vs GCP Cloud Operations.

**Why:** Enterprise customers with existing CloudWatch or GCP Cloud Operations investments need explicit justification for why SRE Agent warrants a consumption-based billing model. The issue provides the comparison table data.

**How:** Add a second table under §5.2.4 titled "SRE Agent Competitive Differentiators" with 4 dimensions (platform integration, autonomous remediation, GitHub-integrated workflows, billing model).

#### §5.2.7 — Microsoft Foundry Unified Stack Narrative (The AI Factory)

**What:** A narrative section articulating the Foundry flywheel: GitHub Copilot → Agent HQ → Foundry Agent Service → SRE Agent, unified by Microsoft Entra identity, Application Insights tracing, and Cosmos DB state persistence.

**Why:** This is the strongest competitive differentiator Microsoft has — a fully integrated AI delivery platform from developer IDE to production autonomous operations. AWS requires 3 separate products with separate billing; GCP requires 4 components with high integration cost. This narrative is completely absent from the current framework.

**How:** A callout block with the narrative, a comparison sidebar table (Microsoft end-to-end vs AWS fragmented vs GCP fragmented), and practitioner guidance.

---

### File 5 — `templates/forms/en/AI_Maturity_Forms_P3_EN_v2.3.md`

**Why this file:** The P3 assessment form is used in Session 4 (Application Platform Deep Dive). The current MLOps questions (§3.3) ask about ML platforms generically but do not capture which AI agent orchestration platform is in use, whether Foundry is deployed, or whether SRE automation exists. Without this data, the assessor cannot trigger S2 recommendations in the follow-on roadmap.

**Where in the file:** New questions are inserted after Q12 (§3.3 AI agents in operations) to deepen the Foundry/AI platform capture, and a new §3.11 Agent Orchestration & SRE Readiness section is added before the footer.

**What:**
- **Q12b** — Which AI model/agent platform is in use? (Azure AI Foundry / AWS Bedrock / Vertex AI / OpenAI direct / Other)
- **Q12c** — Is Azure AI Content Safety or equivalent XPIA protection enabled? (Yes/Partial/No/Planned)
- **Q3.11.1** — Are AI agents orchestrated in production? (Maturity-level scale)
- **Q3.11.2** — Is state persistence managed for AI agents? (Cosmos DB / DynamoDB / Other / None)
- **Q3.11.3** — Is AIOps / SRE automation in use? (Yes/No/Planned + describe)
- **Q3.11.4** — What is the primary AI tracing/observability tool? (App Insights / CloudWatch / Cloud Operations / Custom / None)

**Why:** These questions directly feed the S2 trigger conditions (`Foundry ACR > 0`, `Active_Agent_Flag = Y`) and give the assessor the structured data needed to recommend S2, expand to SRE Agent, and size the opportunity accurately.

---

### File 6 — `docs/reference/docx-reference-appendix.md`

**Why this file:** Keep the reference appendix in sync with framework changes. The most relevant existing section is §1.5 (Implementation Guide - Technology Stack) which references Azure AI Foundry as a Phase 2 technology.

**Where:** At the end of §1.5 under a new "Update Note" heading.

**What:** A cross-reference note pointing practitioners to §5.2.5–5.2.7 of the framework for competitive context when positioning Foundry-based technology stacks in Phase 2 (Platformize) implementations.

---

## Acceptance Criteria Checklist

- [x] Competitive comparison table (Foundry vs Bedrock AgentCore vs Vertex AI) added (§5.2.6)
- [x] Ring classification table for all S2 services added (§5.2.5)
- [x] SRE Agent competitive differentiator table added (§5.2.4 expansion)
- [x] Foundry unified stack narrative added (§5.2.7)
- [x] Constrained deployment guidance for Ring 2 services documented (§5.2.5)
- [x] P3 assessment form updated with Foundry/agent orchestration questions
- [x] Reference appendix cross-reference updated

---

## Affected Pillars, Capabilities, and Strategies

| Dimension | Values |
|-----------|--------|
| Strategy | S2 (primary), S4 (indirect — AI Apps share Foundry) |
| Pillars | P1 (Agent Mode), P2 (Agentic DevOps, Incident Response), P3 (MLOps, AI Agents) |
| Capabilities | 1.1, 1.5, 2.6, 2.9, 3.3, 3.4, 3.5, 3.6 |
| Level Jumps | L1/L2 → L3/L4 (Foundry activation), L2→L4 (SRE Agent autonomous ops) |
