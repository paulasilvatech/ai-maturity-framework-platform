---
title: "AI Maturity Assessment — Formulário de Nominação de Conta"
description: "Formulário interno de nominação para selecionar contas estratégicas para o engajamento AI Maturity Assessment"
author: "Paula Silva"
date: "2026-02-04"
version: "2.3.0"
status: "approved"
tags: ["assessment", "nominação", "interno", "forms", "pt-br"]
---

# AI Maturity Assessment — Formulário de Nominação de Conta

> Nomine uma conta estratégica para um engajamento exclusivo de AI Maturity Assessment — uma experiência VIP dedicada consistindo em 6 sessões durante 12 horas.

## Change Log

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 2.3.0 | 2026-02-04 | Paula Silva | Regras de validação e lógica condicional atualizadas |
| 2.0.0 | 2025-10-15 | Paula Silva | Formulário inicial de nominação |

## Table of Contents

- [1. Visão Geral](#1-visão-geral)
- [2. Campos do Formulário](#2-campos-do-formulário)
- [3. Notas de Implementação](#3-notas-de-implementação)

---

## 1. Visão Geral

**Título:** AI Maturity Assessment — Nominação de Conta

**Descrição:** Nomine sua conta estratégica para um engajamento exclusivo de AI Maturity Assessment. Esta é uma experiência VIP dedicada para uma única conta, consistindo em 6 sessões durante 12 horas. Todos os campos são obrigatórios.

---

## 2. Campos do Formulário

### 2.1 TPID

| Propriedade | Valor |
|-------------|-------|
| **Tipo** | Texto curto |
| **Validação** | Obrigatório |
| **Placeholder** | Digite o TPID da conta |

### 2.2 Nome da Conta

| Propriedade | Valor |
|-------------|-------|
| **Tipo** | Texto curto |
| **Validação** | Obrigatório |
| **Placeholder** | Digite o nome da conta |

### 2.3 Alias do Account Executive

| Propriedade | Valor |
|-------------|-------|
| **Tipo** | Texto curto |
| **Validação** | Obrigatório |
| **Placeholder** | ex., johndoe |

### 2.4 Alias do Solution Specialist

| Propriedade | Valor |
|-------------|-------|
| **Tipo** | Texto curto |
| **Validação** | Obrigatório |
| **Placeholder** | ex., janesmith |

### 2.5 Contato Principal do Cliente — Nome

| Propriedade | Valor |
|-------------|-------|
| **Tipo** | Texto curto |
| **Validação** | Obrigatório |
| **Placeholder** | Nome completo do contato |

### 2.6 Contato Principal do Cliente — Cargo

| Propriedade | Valor |
|-------------|-------|
| **Tipo** | Texto curto |
| **Validação** | Obrigatório |
| **Placeholder** | ex., CTO, VP de Engenharia |

### 2.7 Contato Principal do Cliente — Email

| Propriedade | Valor |
|-------------|-------|
| **Tipo** | Texto curto (formato email) |
| **Validação** | Obrigatório, Formato email |
| **Placeholder** | contato@empresa.com |

### 2.8 Número de Participantes da Conta

| Propriedade | Valor |
|-------------|-------|
| **Tipo** | Número |
| **Validação** | Obrigatório, Mínimo 3 |
| **Placeholder** | Quantas pessoas participarão (recomendado: 3–8) |

### 2.9 Idioma Preferido

| Propriedade | Valor |
|-------------|-------|
| **Tipo** | Opção (Botões de rádio) |
| **Validação** | Obrigatório |
| **Opção 1** | Inglês |
| **Opção 2** | Espanhol |
| **Opção 3** | Português (Brasil) |

### 2.10 Indústria / Segmento da Conta

| Propriedade | Valor |
|-------------|-------|
| **Tipo** | Opção (Dropdown) |
| **Validação** | Obrigatório |
| **Opção 1** | Serviços Financeiros |
| **Opção 2** | Saúde |
| **Opção 3** | Varejo |
| **Opção 4** | Manufatura |
| **Opção 5** | Tecnologia |
| **Opção 6** | Governo |
| **Opção 7** | Energia |
| **Opção 8** | Outro |

### 2.11 Por que esta conta é adequada para o AI Maturity Assessment?

| Propriedade | Valor |
|-------------|-------|
| **Tipo** | Texto longo |
| **Validação** | Obrigatório |
| **Placeholder** | Descreva por que esta conta se beneficiaria do AI Maturity Assessment (ex., importância estratégica, iniciativas de IA, objetivos de transformação) |

### 2.12 Você tem uma oportunidade existente para esta conta?

| Propriedade | Valor |
|-------------|-------|
| **Tipo** | Opção (Botões de rádio) |
| **Validação** | Obrigatório |
| **Opção 1** | Sim, tenho uma oportunidade existente |
| **Opção 2** | Não, isso ajudará a criar novo pipeline |

### 2.13 ID da Oportunidade

> **Lógica condicional:** Mostrar apenas se "Sim" for selecionado na pergunta 2.12.

| Propriedade | Valor |
|-------------|-------|
| **Tipo** | Texto curto |
| **Validação** | Obrigatório se "Sim" selecionado |
| **Placeholder** | Digite o ID da Oportunidade do MSX/CRM |

### 2.14 Como este assessment ajudará a criar novo pipeline?

> **Lógica condicional:** Mostrar apenas se "Não" for selecionado na pergunta 2.12.

| Propriedade | Valor |
|-------------|-------|
| **Tipo** | Texto longo |
| **Validação** | Obrigatório se "Não" selecionado |
| **Placeholder** | Descreva as oportunidades potenciais que este assessment poderia gerar (licenças GitHub Copilot, consumo Azure AI, serviços Platform Engineering) |

---

## 3. Notas de Implementação

- **Lógica Condicional:** As perguntas 2.13 e 2.14 usam lógica condicional baseada na resposta da pergunta 2.12.
- **Todos os campos são OBRIGATÓRIOS** — sem campos opcionais.
- **Validação de email** deve estar habilitada para campos de email.
- **Validação numérica** com valor mínimo de 3 para contagem de participantes.
- Adicionar uma **mensagem de confirmação** após o envio agradecendo pela nominação.
- O assessment consiste em **6 sessões x 2 horas = 12 horas** de engajamento total.

---

*Software GBB Americas | AI Maturity Assessment Framework v2.3*
