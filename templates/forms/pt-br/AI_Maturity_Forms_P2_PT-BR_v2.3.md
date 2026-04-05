---
title: "AI Maturity Assessment — Pilar 2: Ciclo de Vida DevOps"
description: "Formulário de assessment cobrindo 10 capacidades em Ciclo de Vida DevOps"
author: "Paula Silva"
date: "2026-02-04"
version: "2.3.0"
status: "approved"
tags: ["assessment", "pilar-2", "devops-lifecycle", "forms", "pt-br"]
---

# AI Maturity Assessment — Pilar 2: Ciclo de Vida DevOps

> Formulário de descoberta para o Pilar 2 (P2) do AI Maturity Framework, cobrindo automação CI/CD, scan de segurança, gestão de releases e observabilidade.

## Change Log

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 2.3.0 | 2026-02-04 | Paula Silva | Formulário reestruturado com formato markdown-writer, frontmatter YAML e níveis L0–L4 |
| 2.0.0 | 2025-10-15 | Paula Silva | Formulário inicial estruturado com níveis de maturidade L0–L4 |

## Table of Contents

- [1. Informações do Respondente](#1-informações-do-respondente)
- [2. Instruções](#2-instruções)
- [3. Capacidade 2.1 — Automação de Pipeline CI/CD](#3-capacidade-21--automação-de-pipeline-cicd)
- [4. Capacidade 2.2 — Scan de Segurança e DevSecOps](#4-capacidade-22--scan-de-segurança-e-devsecops)
- [5. Capacidade 2.3 — Gestão de Releases e Deploy](#5-capacidade-23--gestão-de-releases-e-deploy)
- [6. Capacidade 2.4 — Observabilidade e Gestão de Incidentes](#6-capacidade-24--observabilidade-e-gestão-de-incidentes)

---

## 1. Informações do Respondente

| Campo | Resposta |
|-------|----------|
| **Nome da Empresa** | |
| **Nome do Respondente** | |
| **Cargo / Posição** | |
| **Data** | |

---

## 2. Instruções

- Para cada pergunta, selecione a opção que melhor descreve seu estado atual.
- Os campos marcados com **\*** são **OBRIGATÓRIOS** — você deve fornecer a informação solicitada.
- Seja específico com métricas e quantidades quando solicitado.

**Referência dos Níveis de Maturidade:**

| Nível | Nome | Descrição |
|-------|------|-----------|
| **L0** | Tradicional | Processos manuais, sem ferramentas IA, times isolados |
| **L1** | IA-Assistido | Pilotos em andamento (<20% adoção), automação básica |
| **L2** | IA-Aprimorado | Adoção escalada (50%+), automação abrangente |
| **L3** | IA-Otimizado | Adoção ampla (75%+), agentes IA para tarefas complexas |
| **L4** | Agêntico | Integração total (90%+), multi-agente, auto-recuperação |

---

## 3. Capacidade 2.1 — Automação de Pipeline CI/CD

### Q1. Quão automatizado está seu pipeline CI/CD?

| Nível | Descrição |
|-------|-----------|
| ☐ L0 — Tradicional | Processos manuais, sem ferramentas IA, times isolados |
| ☐ L1 — IA-Assistido | Pilotos em andamento (<20% adoção), automação básica |
| ☐ L2 — IA-Aprimorado | Adoção escalada (50%+), automação abrangente |
| ☐ L3 — IA-Otimizado | Adoção ampla (75%+), agentes IA para tarefas complexas |
| ☐ L4 — Agêntico | Integração total (90%+), multi-agente, auto-recuperação |

**\* Descreva o nível de automação e ferramentas usadas:**

> _Resposta:_

### Q2. Qual é o tempo médio de build?

| ☐ >1 hora | ☐ 30–60 min | ☐ 15–30 min | ☐ 5–15 min | ☐ <5 min |
|-----------|-------------|-------------|------------|---------|

**\* Informe o tempo exato médio de build em minutos:**

> _Resposta:_

### Q3. Com que frequência os builds são acionados?

| ☐ Semanal | ☐ Diário | ☐ Múltiplos/dia | ☐ Por commit | ☐ On-demand |
|-----------|----------|-----------------|-------------|------------|

**\* Informe o número aproximado de builds por dia/semana:**

> _Resposta:_

### Q4. As configurações do pipeline são gerenciadas como código?

| ☐ Sim | ☐ Parcial | ☐ Não | ☐ Planejado |
|-------|-----------|-------|-------------|

**\* Liste as ferramentas CI/CD usadas (GitHub Actions, Azure DevOps, etc.):**

> _Resposta:_

---

## 4. Capacidade 2.2 — Scan de Segurança e DevSecOps

### Q5. Os scans de segurança estão integrados no CI/CD?

| ☐ Sim | ☐ Parcial | ☐ Não | ☐ Planejado |
|-------|-----------|-------|-------------|

**\* Liste ferramentas de scan (SAST, DAST, SCA):**

> _Resposta:_

### Q6. Como as vulnerabilidades são triadas e priorizadas?

| Nível | Descrição |
|-------|-----------|
| ☐ L0 — Tradicional | Processos manuais, sem ferramentas IA, times isolados |
| ☐ L1 — IA-Assistido | Pilotos em andamento (<20% adoção), automação básica |
| ☐ L2 — IA-Aprimorado | Adoção escalada (50%+), automação abrangente |
| ☐ L3 — IA-Otimizado | Adoção ampla (75%+), agentes IA para tarefas complexas |
| ☐ L4 — Agêntico | Integração total (90%+), multi-agente, auto-recuperação |

**\* Descreva o processo de triagem e SLAs:**

> _Resposta:_

### Q7. Qual é o tempo médio para remediar vulnerabilidades críticas?

| ☐ >30 dias | ☐ 15–30 dias | ☐ 7–15 dias | ☐ 1–7 dias | ☐ <24 horas |
|-----------|-------------|-------------|-----------|------------|

**\* Informe o tempo exato médio de remediação:**

> _Resposta:_

### Q8. A verificação de compliance é automatizada?

| ☐ Sim | ☐ Parcial | ☐ Não | ☐ Planejado |
|-------|-----------|-------|-------------|

**\* Liste frameworks de compliance e ferramentas usadas:**

> _Resposta:_

---

## 5. Capacidade 2.3 — Gestão de Releases e Deploy

### Q9. Qual é sua frequência de deploy?

| ☐ Mensal | ☐ Semanal | ☐ Diário | ☐ Múltiplos/dia | ☐ On-demand |
|----------|-----------|----------|-----------------|------------|

**\* Informe o número exato de deploys por semana/mês:**

> _Resposta:_

### Q10. Como os releases são gerenciados e orquestrados?

| Nível | Descrição |
|-------|-----------|
| ☐ L0 — Tradicional | Processos manuais, sem ferramentas IA, times isolados |
| ☐ L1 — IA-Assistido | Pilotos em andamento (<20% adoção), automação básica |
| ☐ L2 — IA-Aprimorado | Adoção escalada (50%+), automação abrangente |
| ☐ L3 — IA-Otimizado | Adoção ampla (75%+), agentes IA para tarefas complexas |
| ☐ L4 — Agêntico | Integração total (90%+), multi-agente, auto-recuperação |

**\* Descreva o processo de release e aprovações:**

> _Resposta:_

### Q11. Feature flags são usadas para rollouts controlados?

| ☐ Sim | ☐ Parcial | ☐ Não | ☐ Planejado |
|-------|-----------|-------|-------------|

**\* Liste ferramentas de feature flags e porcentagem de uso:**

> _Resposta:_

### Q12. Qual é a taxa de falha de mudanças?

| ☐ >30% | ☐ 15–30% | ☐ 5–15% | ☐ 1–5% | ☐ <1% |
|---------|----------|---------|--------|-------|

**\* Informe a taxa exata de falha de mudanças:**

> _Resposta:_

---

## 6. Capacidade 2.4 — Observabilidade e Gestão de Incidentes

### Q13. Quão abrangente é sua cobertura de monitoramento?

| Nível | Descrição |
|-------|-----------|
| ☐ L0 — Tradicional | Processos manuais, sem ferramentas IA, times isolados |
| ☐ L1 — IA-Assistido | Pilotos em andamento (<20% adoção), automação básica |
| ☐ L2 — IA-Aprimorado | Adoção escalada (50%+), automação abrangente |
| ☐ L3 — IA-Otimizado | Adoção ampla (75%+), agentes IA para tarefas complexas |
| ☐ L4 — Agêntico | Integração total (90%+), multi-agente, auto-recuperação |

**\* Descreva ferramentas de monitoramento e porcentagem de cobertura:**

> _Resposta:_

### Q14. Qual é o Tempo Médio de Recuperação (MTTR)?

| ☐ >1 semana | ☐ 1–7 dias | ☐ 1–24 horas | ☐ 1–4 horas | ☐ <1 hora |
|-------------|-----------|-------------|------------|---------|

**\* Informe o MTTR exato médio:**

> _Resposta:_

### Q15. Tracing distribuído está implementado?

| ☐ Sim | ☐ Parcial | ☐ Não | ☐ Planejado |
|-------|-----------|-------|-------------|

**\* Liste ferramentas de tracing (Jaeger, Zipkin, App Insights, etc.):**

> _Resposta:_

### Q16. Como a resposta a incidentes é gerenciada?

| Nível | Descrição |
|-------|-----------|
| ☐ L0 — Tradicional | Processos manuais, sem ferramentas IA, times isolados |
| ☐ L1 — IA-Assistido | Pilotos em andamento (<20% adoção), automação básica |
| ☐ L2 — IA-Aprimorado | Adoção escalada (50%+), automação abrangente |
| ☐ L3 — IA-Otimizado | Adoção ampla (75%+), agentes IA para tarefas complexas |
| ☐ L4 — Agêntico | Integração total (90%+), multi-agente, auto-recuperação |

**\* Descreva o processo de resposta e rotação de plantão:**

> _Resposta:_

---

*Software GBB Americas | AI Maturity Assessment Framework v2.3*
