---
title: "AI Maturity Assessment — Pilar 3: Plataforma de Aplicações"
description: "Formulário de assessment cobrindo 10 capacidades em Plataforma de Aplicações"
author: "Paula Silva"
date: "2026-02-04"
version: "2.3.0"
status: "approved"
tags: ["assessment", "pilar-3", "plataforma-aplicacoes", "forms", "pt-br"]
---

# AI Maturity Assessment — Pilar 3: Plataforma de Aplicações

> Formulário de descoberta para o Pilar 3 (P3) do AI Maturity Framework, cobrindo arquitetura cloud, platform engineering, MLOps e gestão de dados.

## Change Log

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 2.3.0 | 2026-02-04 | Paula Silva | Formulário reestruturado com formato markdown-writer, frontmatter YAML e níveis L0–L4 |
| 2.0.0 | 2025-10-15 | Paula Silva | Formulário inicial estruturado com níveis de maturidade L0–L4 |

## Table of Contents

- [1. Informações do Respondente](#1-informações-do-respondente)
- [2. Instruções](#2-instruções)
- [3. Capacidade 3.1 — Arquitetura Cloud e Infraestrutura](#3-capacidade-31--arquitetura-cloud-e-infraestrutura)
- [4. Capacidade 3.2 — Platform Engineering e IDP](#4-capacidade-32--platform-engineering-e-idp)
- [5. Capacidade 3.3 — Operações AI/ML (MLOps)](#5-capacidade-33--operações-aiml-mlops)
- [6. Capacidade 3.4 — Gestão de Dados e Governança](#6-capacidade-34--gestão-de-dados-e-governança)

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

## 3. Capacidade 3.1 — Arquitetura Cloud e Infraestrutura

### Q1. Quão madura é sua arquitetura cloud?

| Nível | Descrição |
|-------|-----------|
| ☐ L0 — Tradicional | Processos manuais, sem ferramentas IA, times isolados |
| ☐ L1 — IA-Assistido | Pilotos em andamento (<20% adoção), automação básica |
| ☐ L2 — IA-Aprimorado | Adoção escalada (50%+), automação abrangente |
| ☐ L3 — IA-Otimizado | Adoção ampla (75%+), agentes IA para tarefas complexas |
| ☐ L4 — Agêntico | Integração total (90%+), multi-agente, auto-recuperação |

**\* Descreva os provedores cloud e padrão de arquitetura:**

> _Resposta:_

### Q2. Qual porcentagem de aplicações estão containerizadas?

| ☐ 0% | ☐ <25% | ☐ 25–50% | ☐ 50–75% | ☐ >75% |
|-------|--------|----------|----------|--------|

**\* Informe o número exato de apps containerizadas vs total:**

> _Resposta:_

### Q3. Kubernetes é usado para orquestração?

| ☐ Sim | ☐ Parcial | ☐ Não | ☐ Planejado |
|-------|-----------|-------|-------------|

**\* Liste plataformas Kubernetes (AKS, EKS, GKE, etc.) e número de clusters:**

> _Resposta:_

### Q4. Como a infraestrutura é gerenciada?

| Nível | Descrição |
|-------|-----------|
| ☐ L0 — Tradicional | Processos manuais, sem ferramentas IA, times isolados |
| ☐ L1 — IA-Assistido | Pilotos em andamento (<20% adoção), automação básica |
| ☐ L2 — IA-Aprimorado | Adoção escalada (50%+), automação abrangente |
| ☐ L3 — IA-Otimizado | Adoção ampla (75%+), agentes IA para tarefas complexas |
| ☐ L4 — Agêntico | Integração total (90%+), multi-agente, auto-recuperação |

**\* Liste ferramentas IaC e porcentagem de infraestrutura como código:**

> _Resposta:_

---

## 4. Capacidade 3.2 — Platform Engineering e IDP

### Q5. Vocês têm uma Plataforma Interna de Desenvolvedor (IDP)?

| ☐ Sim | ☐ Parcial | ☐ Não | ☐ Planejado |
|-------|-----------|-------|-------------|

**\* Descreva as ferramentas IDP (Backstage, Port, etc.) e capacidades:**

> _Resposta:_

### Q6. Golden paths estão definidos para cenários comuns?

| ☐ Sim | ☐ Parcial | ☐ Não | ☐ Planejado |
|-------|-----------|-------|-------------|

**\* Liste os golden paths/templates disponíveis:**

> _Resposta:_

### Q7. Como os desenvolvedores provisionam recursos?

| Nível | Descrição |
|-------|-----------|
| ☐ L0 — Tradicional | Processos manuais, sem ferramentas IA, times isolados |
| ☐ L1 — IA-Assistido | Pilotos em andamento (<20% adoção), automação básica |
| ☐ L2 — IA-Aprimorado | Adoção escalada (50%+), automação abrangente |
| ☐ L3 — IA-Otimizado | Adoção ampla (75%+), agentes IA para tarefas complexas |
| ☐ L4 — Agêntico | Integração total (90%+), multi-agente, auto-recuperação |

**\* Descreva o processo de provisionamento self-service:**

> _Resposta:_

### Q8. Qual é a taxa de adoção da plataforma?

| ☐ <25% | ☐ 25–50% | ☐ 50–75% | ☐ >75% | ☐ >90% |
|---------|----------|----------|--------|--------|

**\* Informe o número exato de times usando a plataforma:**

> _Resposta:_

---

## 5. Capacidade 3.3 — Operações AI/ML (MLOps)

### Q9. Quão maduras são suas práticas de MLOps?

| Nível | Descrição |
|-------|-----------|
| ☐ L0 — Tradicional | Processos manuais, sem ferramentas IA, times isolados |
| ☐ L1 — IA-Assistido | Pilotos em andamento (<20% adoção), automação básica |
| ☐ L2 — IA-Aprimorado | Adoção escalada (50%+), automação abrangente |
| ☐ L3 — IA-Otimizado | Adoção ampla (75%+), agentes IA para tarefas complexas |
| ☐ L4 — Agêntico | Integração total (90%+), multi-agente, auto-recuperação |

**\* Descreva as plataformas e ferramentas ML usadas:**

> _Resposta:_

### Q10. Os modelos ML são versionados e rastreados?

| ☐ Sim | ☐ Parcial | ☐ Não | ☐ Planejado |
|-------|-----------|-------|-------------|

**\* Liste ferramentas de registro de modelos e número em produção:**

> _Resposta:_

### Q11. Como o desempenho dos modelos é monitorado?

| Nível | Descrição |
|-------|-----------|
| ☐ L0 — Tradicional | Processos manuais, sem ferramentas IA, times isolados |
| ☐ L1 — IA-Assistido | Pilotos em andamento (<20% adoção), automação básica |
| ☐ L2 — IA-Aprimorado | Adoção escalada (50%+), automação abrangente |
| ☐ L3 — IA-Otimizado | Adoção ampla (75%+), agentes IA para tarefas complexas |
| ☐ L4 — Agêntico | Integração total (90%+), multi-agente, auto-recuperação |

**\* Descreva ferramentas de monitoramento e métricas rastreadas:**

> _Resposta:_

### Q12. Agentes IA são usados nas operações?

| ☐ Sim | ☐ Parcial | ☐ Não | ☐ Planejado |
|-------|-----------|-------|-------------|

**\* Descreva casos de uso de agentes IA e ferramentas:**

> _Resposta:_

---

## 6. Capacidade 3.4 — Gestão de Dados e Governança

### Q13. Como a governança de dados está implementada?

| Nível | Descrição |
|-------|-----------|
| ☐ L0 — Tradicional | Processos manuais, sem ferramentas IA, times isolados |
| ☐ L1 — IA-Assistido | Pilotos em andamento (<20% adoção), automação básica |
| ☐ L2 — IA-Aprimorado | Adoção escalada (50%+), automação abrangente |
| ☐ L3 — IA-Otimizado | Adoção ampla (75%+), agentes IA para tarefas complexas |
| ☐ L4 — Agêntico | Integração total (90%+), multi-agente, auto-recuperação |

**\* Descreva ferramentas e políticas de governança:**

> _Resposta:_

### Q14. Os controles de qualidade de dados são automatizados?

| ☐ Sim | ☐ Parcial | ☐ Não | ☐ Planejado |
|-------|-----------|-------|-------------|

**\* Liste ferramentas de qualidade de dados e frequência de verificação:**

> _Resposta:_

### Q15. A linhagem de dados é rastreada?

| ☐ Sim | ☐ Parcial | ☐ Não | ☐ Planejado |
|-------|-----------|-------|-------------|

**\* Liste ferramentas de linhagem (Purview, DataHub, etc.):**

> _Resposta:_

### Q16. Como o acesso a dados é controlado?

| Nível | Descrição |
|-------|-----------|
| ☐ L0 — Tradicional | Processos manuais, sem ferramentas IA, times isolados |
| ☐ L1 — IA-Assistido | Pilotos em andamento (<20% adoção), automação básica |
| ☐ L2 — IA-Aprimorado | Adoção escalada (50%+), automação abrangente |
| ☐ L3 — IA-Otimizado | Adoção ampla (75%+), agentes IA para tarefas complexas |
| ☐ L4 — Agêntico | Integração total (90%+), multi-agente, auto-recuperação |

**\* Descreva mecanismos de controle de acesso e processos de auditoria:**

> _Resposta:_

---

*Software GBB Americas | AI Maturity Assessment Framework v2.3*
