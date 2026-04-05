# AI Maturity Scoring Criteria — Pillar 2: DevOps Lifecycle v2.3

> **Markdown version** — replaces the previously encrypted DOCX binary.

| Attribute | Value |
|-----------|-------|
| **Document** | AI_Maturity_Scoring_Criteria_P2_v2.3 |
| **Type** | Detailed Scoring Criteria |
| **Pillar** | P2 — DevOps Lifecycle |
| **Capabilities** | 10 (C2.1 – C2.10) |
| **Version** | v2.3 |

---

## Overview

Detailed maturity level definitions (L0–L4) for each of the 10 capabilities in Pillar 2: DevOps Lifecycle. Includes DORA metrics alignment and security scanning criteria.

---

## C2.1 — CI/CD Pipeline Automation

**Weight:** 3 (High) | **PE Relevant:** Yes

| Level | Score | Description | KPI Thresholds |
|-------|-------|-------------|----------------|
| **L0** | 0 | No CI/CD pipelines. Manual builds and deployments. Scripts run locally. | No automation |
| **L1** | 1 | Basic CI pipelines for some repos. Manual deployment. Build automation <50% of projects. | <50% repos with CI |
| **L2** | 2 | CI/CD pipelines for all production repos. GitHub Actions or equivalent. Automated testing in pipelines. | 80%+ repos with CI/CD |
| **L3** | 3 | Advanced pipelines with matrix builds, caching, reusable workflows. Pipeline-as-code fully adopted. AI-assisted pipeline optimization. | 95%+ repos, reusable workflows |
| **L4** | 4 | Agentic CI/CD — natural language pipeline creation. Self-optimizing pipelines. AI agents manage pipeline lifecycle. | 100% automated, agentic management |

---

## C2.2 — Test Automation & Quality Gates

**Weight:** 3 (High) | **PE Relevant:** No

| Level | Score | Description | KPI Thresholds |
|-------|-------|-------------|----------------|
| **L0** | 0 | No automated test gates. Manual QA process. No release criteria defined. | No quality gates |
| **L1** | 1 | Basic automated tests in CI. Some quality gates. Manual approval steps. | Basic gates, manual approval |
| **L2** | 2 | Comprehensive quality gates (code coverage, security scan, lint). Automated approval for passing builds. | Multi-gate pipeline, 60%+ coverage required |
| **L3** | 3 | Risk-based testing with AI prioritization. Performance testing in pipeline. Test impact analysis drives execution. | AI test prioritization, 80%+ coverage |
| **L4** | 4 | Autonomous quality assurance. AI agents generate, execute, and maintain tests. Self-healing test suites. | Autonomous QA, 90%+ coverage |

---

## C2.3 — Security Scanning & Compliance (GHAS)

**Weight:** 3 (High) | **PE Relevant:** No

| Level | Score | Description | KPI Thresholds |
|-------|-------|-------------|----------------|
| **L0** | 0 | No automated security scanning. Periodic manual audits only. No dependency tracking. | No scanning |
| **L1** | 1 | Basic dependency scanning (Dependabot or equivalent). Ad-hoc SAST. No secret scanning. | Basic dependency scanning |
| **L2** | 2 | GHAS enabled: CodeQL, Secret Scanning, Dependabot. Security alerts tracked. >50% remediation within SLA. | GHAS enabled, >50% remediation |
| **L3** | 3 | Full GHAS with custom CodeQL queries. Autofix enabled. >80% remediation within SLA. Supply chain security (SBOM). Integration with Defender for Cloud. | Custom queries, >80% remediation, SBOM |
| **L4** | 4 | AI agents autonomously remediate vulnerabilities. Zero-day response <4 hours. Code-to-cloud security posture. Continuous compliance verification. | Autonomous remediation, <4h response |

---

## C2.4 — Release Management & Deployment

**Weight:** 3 (High) | **PE Relevant:** Yes

| Level | Score | Description | KPI Thresholds |
|-------|-------|-------------|----------------|
| **L0** | 0 | Manual deployments. No release process. Deployments are high-risk events. | Manual, monthly or less |
| **L1** | 1 | Basic deployment automation. Weekly releases. Change approval boards. | Weekly releases, manual approval |
| **L2** | 2 | Automated deployments to staging/production. Feature flags. Blue/green or canary deployments. Daily releases possible. | Daily capable, feature flags |
| **L3** | 3 | Progressive rollouts with automated rollback. Release confidence scoring. Multiple daily deployments. GitOps workflows. | Multiple daily, automated rollback |
| **L4** | 4 | Continuous deployment with AI-driven release decisions. Self-healing deployments. Zero-downtime guaranteed. | Continuous, AI-managed releases |

---

## C2.5 — Observability & Monitoring

**Weight:** 2 (Medium) | **PE Relevant:** Yes

| Level | Score | Description | KPI Thresholds |
|-------|-------|-------------|----------------|
| **L0** | 0 | No monitoring beyond basic health checks. Reactive incident detection only. | No observability |
| **L1** | 1 | Basic application monitoring (APM). Alerts configured for critical services. Log aggregation in place. | Basic APM, critical alerts |
| **L2** | 2 | Comprehensive observability: metrics, logs, traces. Distributed tracing. SLIs/SLOs defined. Dashboards for key services. | Full observability stack, SLOs defined |
| **L3** | 3 | AI-powered anomaly detection. Predictive alerting. Correlation analysis across services. Business-level observability. | AI anomaly detection, predictive alerts |
| **L4** | 4 | Autonomous observability. AI agents monitor, diagnose, and remediate. Self-optimizing SLOs. Proactive capacity management. | Autonomous monitoring, self-healing |

---

## C2.6 — Incident Response & Management

**Weight:** 2 (Medium) | **PE Relevant:** No

| Level | Score | Description | KPI Thresholds |
|-------|-------|-------------|----------------|
| **L0** | 0 | No incident management process. Ad-hoc response. No post-mortems. | No process, MTTR >24h |
| **L1** | 1 | Basic incident process defined. On-call rotation exists. Some post-mortems. MTTR >4 hours. | Basic process, MTTR >4h |
| **L2** | 2 | Structured incident management with runbooks. Automated alerting and escalation. MTTR <2 hours. Regular blameless retrospectives. | Runbooks, MTTR <2h |
| **L3** | 3 | AI-assisted incident triage and diagnosis. Automated runbook execution. MTTR <30 minutes. Predictive incident prevention. | AI-assisted, MTTR <30min |
| **L4** | 4 | Azure SRE Agent or equivalent handles incident lifecycle autonomously. Self-healing systems. MTTR <5 minutes. Continuous improvement from incident patterns. | Autonomous SRE, MTTR <5min |

---

## C2.7 — Infrastructure as Code & Automation

**Weight:** 2 (Medium) | **PE Relevant:** Yes

| Level | Score | Description | KPI Thresholds |
|-------|-------|-------------|----------------|
| **L0** | 0 | Manual infrastructure provisioning (portal, CLI). No IaC. Snowflake servers. | No IaC |
| **L1** | 1 | Some IaC (Terraform, Bicep, ARM). <30% of infrastructure managed as code. Scripts in source control. | <30% IaC |
| **L2** | 2 | 60%+ infrastructure managed as IaC. Module library for common patterns. Policy-as-code for compliance. | 60%+ IaC, policy-as-code |
| **L3** | 3 | 90%+ IaC. Golden path templates. Self-service infrastructure provisioning. Environment creation <15 minutes. | 90%+ IaC, <15 min provisioning |
| **L4** | 4 | AI-generated IaC. Autonomous infrastructure optimization. Intent-based infrastructure (describe desired state in natural language). | AI-generated IaC, intent-based |

---

## C2.8 — DORA Metrics & Performance

**Weight:** 2 (Medium) | **PE Relevant:** No

| Level | Score | Description | KPI Thresholds |
|-------|-------|-------------|----------------|
| **L0** | 0 | DORA metrics not tracked. No visibility into delivery performance. | No DORA tracking |
| **L1** | 1 | Basic metrics collected manually. Monthly deployment frequency. Lead time measured in days/weeks. | Monthly deploys, days lead time |
| **L2** | 2 | DORA metrics tracked automatically. Weekly+ deployments. Lead time <1 day. Change failure rate <15%. MTTR <24h. | Weekly deploys, <1d lead time, <15% CFR |
| **L3** | 3 | Daily+ deployments. Lead time <1 hour. Change failure rate <10%. MTTR <1 hour. Metrics visible to all teams. | Daily deploys, <1h lead time, <10% CFR |
| **L4** | 4 | Continuous deployment. Lead time in minutes. Change failure rate <5%. MTTR <5 minutes. AI-driven performance optimization. | Continuous, minutes lead time, <5% CFR |

---

## C2.9 — Agentic DevOps & SRE Automation

**Weight:** 2 (Medium) | **PE Relevant:** Yes

| Level | Score | Description | KPI Thresholds |
|-------|-------|-------------|----------------|
| **L0** | 0 | No AI/ML in operations. Fully manual ops processes. | No AI in ops |
| **L1** | 1 | Basic automation scripts. ChatOps for notifications. Initial exploration of AI for ops. | Basic automation |
| **L2** | 2 | AI-assisted operations (anomaly detection, log analysis). Some automated remediation. AIOps tools evaluated. | AI-assisted, some auto-remediation |
| **L3** | 3 | Azure SRE Agent deployed. AI agents handle routine incidents. Semi-autonomous operations. Predictive maintenance. | SRE Agent active, semi-autonomous |
| **L4** | 4 | Multi-agent SRE systems. Autonomous incident response, capacity planning, security remediation. Self-healing infrastructure. | Multi-agent SRE, fully autonomous |

---

## C2.10 — Deployment Frequency & Velocity

**Weight:** 2 (Medium) | **PE Relevant:** No

| Level | Score | Description | KPI Thresholds |
|-------|-------|-------------|----------------|
| **L0** | 0 | Deployments monthly or less. Each deployment is manual and risky. | Monthly or less |
| **L1** | 1 | Weekly deployments. Some automation. Deployment documentation exists. | Weekly |
| **L2** | 2 | Daily deployments. Fully automated pipeline. Low-risk deployments. Multiple environments. | Daily |
| **L3** | 3 | Multiple daily deployments. On-demand releases. Feature flags drive release management. | Multiple daily |
| **L4** | 4 | Continuous deployment on every commit. Zero-touch releases. AI manages release cadence. | Every commit, continuous |

---

*For the machine-readable version of these criteria, see `docs/framework/scoring-criteria.json`.*
