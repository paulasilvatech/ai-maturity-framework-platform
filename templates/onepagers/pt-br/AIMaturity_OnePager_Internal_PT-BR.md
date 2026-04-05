# Avaliação de Maturidade em IA — Resumo (Interno)

> **Versão Markdown** do documento PDF one-pager correspondente.

| Atributo | Valor |
|----------|-------|
| **Documento** | AIMaturity_OnePager_Internal_PTBR.pdf |
| **Tipo** | PDF One-Pager |
| **Audiência** | Equipes Internas |
| **Idioma** | Português (Brasil) |
| **Versão** | v2.3 |

---

## Visão Geral do Framework

A Avaliação de Maturidade em IA é uma metodologia estruturada para avaliar a prontidão organizacional através de **3 pilares**, **28 capacidades**, **5 níveis de maturidade** e **7 movimentos estratégicos**.

### 3 Pilares

| Pilar | ID | Capacidades | Escopo |
|-------|----|-------------|--------|
| **Produtividade do Desenvolvedor** | P1 | 8 (C1–C8) | Qualidade de código, adoção de codificação IA, testes, dívida técnica, inner source |
| **Ciclo de Vida DevOps** | P2 | 10 (C1–C10) | CI/CD, GHAS, métricas DORA, monitoramento, SRE, segurança da cadeia de suprimentos |
| **Plataforma de Aplicações** | P3 | 10 (C1–C10) | Plataformas de contêineres, IDP, serviços de IA, governança, sistemas multi-agente |

### 5 Níveis de Maturidade

| Nível | Nome | Adoção de IA | Características-Chave |
|-------|------|-------------|----------------------|
| **L0** | Tradicional | 0% | Processos manuais, sem ferramentas de IA, equipes isoladas |
| **L1** | Assistido por IA | <20% | Pilotando ferramentas de IA, automação básica |
| **L2** | Aprimorado por IA | 50%+ | Adoção significativa de IA, automação abrangente |
| **L3** | Otimizado por IA | 75%+ | Agentes de IA para tarefas complexas, capacidades preditivas |
| **L4** | Agêntico/Autônomo | 90%+ | Sistemas multi-agente, auto-recuperação, intervenção humana mínima |

---

## 7 Estratégias

| # | Estratégia | Pilares Principais | Resultado-Chave |
|---|-----------|-------------------|----------------|
| **S1** | Migração para Plataforma GitHub | P1, P2 | Implementar GitHub + GHAS |
| **S2** | Integração Foundry + SRE | P2, P3 | Habilitar Agentes de IA |
| **S3** | Modernização de Apps (Três Horizontes) | P3 | Engenharia de Plataformas |
| **S4** | Desenvolvimento de Apps de IA | P3 | Construir Aplicações de IA |
| **S5** | Aceleração GHCP | P1 | Expandir licenças Copilot |
| **S6** | Ativação Agêntica | P1, P2 | Ativar PRU e Agentes de Codificação |
| **S7** | Segurança e Governança | P2, P3 | Segurança Código-à-Nuvem + Governança de IA |

---

## Metodologia de Pontuação

### Fórmula

```
Pontuação do Pilar = SUMPRODUCT(pontuações_capacidade, pesos_capacidade) / SUM(pesos_capacidade)
```

### Pesos de Capacidades

| Peso | Prioridade | Quantidade | Descrição |
|------|-----------|------------|----------|
| **3** | Alta | 8 capacidades | Diferenciadores principais — maior impacto na maturidade |
| **2** | Média | 20 capacidades | Capacidades de suporte — importantes para completude |

### Pesos de Perguntas

| Peso | Classificação | Uso |
|------|--------------|-----|
| **1.0** | Alto | Perguntas de KPI críticas |
| **0.8** | Médio | Perguntas de práticas importantes |
| **0.5** | Baixo | Perguntas de detalhes de suporte |
| **0.3** | Informativo | Perguntas de contexto e antecedentes |

### Unidades de Pontuação

- **porcentagem** — Taxas de adoção, métricas de cobertura (ex., "Qual % dos repos usam Copilot?")
- **contagem** — Números absolutos (ex., "Quantos pipelines executam diariamente?")
- **booleano** — Verificações Sim/Não de presença (ex., "A varredura de segredos está habilitada?")
- **escala** — Avaliação qualitativa em uma escala definida (ex., "Avalie a maturidade do seu IDP")

---

## Sessões de Avaliação

| Sessão | Tema | Duração | Propósito Interno |
|--------|------|---------|------------------|
| **S1** | Descoberta Executiva | 2 horas | Qualificar oportunidade, entender contexto estratégico |
| **S2** | Produtividade do Desenvolvedor (P1) | 2 horas | Avaliar 8 capacidades, identificar expansão de Copilot |
| **S3** | Ciclo de Vida DevOps (P2) | 2 horas | Avaliar 10 capacidades, identificar lacunas GHAS/Actions |
| **S4** | Plataforma de Aplicações (P3) | 2 horas | Avaliar 10 capacidades, identificar oportunidades de plataforma/IA |
| **S5** | Análise e Pontuação | 2 horas | Pontuação interna, análise de lacunas, preparação do roadmap |
| **S6** | Apresentação do Roadmap | 2 horas | Apresentar descobertas, alinhar próximos passos, garantir compromisso |

---

## PE Readiness e Dimensionamento T-Shirt

| Tamanho | Contagem de Desenvolvedores | Faixa ACR | Escopo Típico |
|---------|----------------------------|-----------|---------------|
| **S** | 100–250 | $50K–$150K | Foco em um único pilar, melhorias direcionadas |
| **M** | 250–500 | $150K–$500K | Engajamento de dois pilares, iniciativas cross-funcionais |
| **L** | 500–1.000 | $500K–$1.5M | Implantação completa do framework, engenharia de plataformas |
| **XL** | 1.000+ | $1.5M+ | Transformação em nível empresarial, multi-região |

### Limites de Pontuação para PE Readiness

| Faixa de Pontuação | Prontidão | Ação Recomendada |
|--------------------|-----------|-----------------|
| **0.0–1.0** | Não Pronto | Construção de fundamentos necessária; foco em S1, S5 |
| **1.0–2.0** | Emergente | Investimentos direcionados nas áreas de maior lacuna |
| **2.0–3.0** | Pronto | Engajamento PE completo com roadmap por fases |
| **3.0–4.0** | Avançado | Otimização e ativação agêntica (S6) |

---

## Integração MCEM

| Estágio MCEM | Fase da Avaliação | Atividades |
|-------------|-------------------|-----------|
| **Estágio 1: Qualify** | Pré-Avaliação | Identificação de contas, mapeamento de stakeholders |
| **Estágio 2: Inspire** | Sessões S1–S4 | Descoberta, coleta de evidências, pontuação |
| **Estágio 3: Design** | Sessões S5–S6 | Análise, roadmap, design de solução |
| **Estágio 4: Empower** | Pós-Avaliação | Suporte à implementação, expansão |

---

## Métricas-Chave e ROI

| Métrica | Meta |
|---------|------|
| **Avaliações por GBB/ano** | 10–15 |
| **Pipeline médio por avaliação** | $200K |
| **Meta anual de pipeline (10 avaliações)** | $2M |
| **Esforço do GBB por avaliação** | ~32 horas (4 dias) |
| **ROI** | 50:1 |
| **Tempo para pipeline** | 4–6 semanas pós-avaliação |
