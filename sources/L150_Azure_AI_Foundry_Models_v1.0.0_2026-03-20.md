---
title: "L150 Azure AI Foundry Models"
description: "L150 pitch deck covering Microsoft Foundry Models -- 11,000+ frontier and open models including foundation, reasoning, image/video, document intelligence, and coding models, with deployment options, pricing, and enterprise requirements."
author: "Paula Silva"
date: "2026-03-20"
version: "1.0.0"
status: "active"
tags:
  - Azure AI Foundry
  - Foundry Models
  - GPT
  - Claude
  - Grok
  - Llama
  - DeepSeek
  - Mistral
  - Reasoning Models
  - Image Generation
  - Coding Models
  - Model Router
  - Enterprise AI
client: "Grupo SURA"
---

# L150 Azure AI Foundry Models

> A comprehensive overview of Microsoft Foundry Models -- offering 11,000+ frontier, specialized, and open models across foundation, reasoning, image/video, document intelligence, and coding categories, with flexible deployment options and enterprise-grade security.

## Change Log

| Version | Date       | Author       | Changes          |
|---------|------------|--------------|------------------|
| 1.0.0   | 2026-03-20 | Paula Silva  | Initial version  |

## Table of Contents

- [1. Microsoft Foundry Platform](#1-microsoft-foundry-platform)
- [2. Foundry Models Overview](#2-foundry-models-overview)
- [3. Foundation Models (LLMs/SLMs)](#3-foundation-models-llmsslms)
- [4. Reasoning Models](#4-reasoning-models)
- [5. Image and Video Models](#5-image-and-video-models)
- [6. Document Intelligence Models](#6-document-intelligence-models)
- [7. Coding Models](#7-coding-models)
- [8. Deployment and Pricing](#8-deployment-and-pricing)
- [9. Partner and Community Models](#9-partner-and-community-models)
- [10. Model Selection and Routing](#10-model-selection-and-routing)
- [11. Enterprise Requirements](#11-enterprise-requirements)
- [References](#references)

---

## 1. Microsoft Foundry Platform

### 1.1 The AI App and Agent Factory

Microsoft Foundry is the comprehensive platform of models, agents, and tools to design, customize, and manage AI applications and agents at scale. Core components:

- **Models** -- 11,000+ frontier and open models
- **Agent Service** -- deploy and manage agents
- **IQ** -- intelligence layer
- **Tools** -- 1,400+ pre-built connections and MCP tools
- **Machine Learning** -- training and customization
- **Security, compliance, and governance** -- Microsoft Security integrations

### 1.2 Powered by Microsoft Foundry

| Platform | Description |
|----------|-------------|
| Copilot Studio | Low-code managed environment for AI business process automation |
| Visual Studio / GitHub | Pro-code environment for commercial AI solutions |
| Microsoft Foundry | Comprehensive platform for AI apps and agents at scale |
| Microsoft Fabric | Complete data platform to accelerate AI innovation |

### 1.3 Challenges with AI Models

- Scalability and performance
- Difficulty selecting the right models
- Cost management and resource optimization

---

## 2. Foundry Models Overview

### 2.1 Model Breadth

Every model. Every use case. One platform.

- Avoid model lock-in with flexible model selection
- Curated for organizations
- Explore, compare, evaluate, and swap models with ease
- 11,000+ frontier, specialized, and open models

### 2.2 Models Direct from Azure

Azure-hosted, Azure-sold, licensed and supported directly by Microsoft:

- **Unified access** -- one portal for all models, billing, and governance
- **Scalable deployment** -- flexible options including Provisioned Throughput
- **Enterprise-ready** -- compliance, security, and SLA-backed reliability

### 2.3 Why Choose Models Direct from Azure?

| Benefit | Description |
|---------|-------------|
| Simplified licensing and support | Sold and supported directly by Microsoft, single license and contract |
| Lower operational friction | Unified billing, governance, and PTU portability across Azure models |
| Easier experimentation | Test, compare, and switch between models seamlessly in a single Azure environment |
| Cost efficiency with choice | Pay-as-you-go without infrastructure overhead or reserved PTUs for predictable performance |
| Secure and compliant | Built-in compliance, security, and global availability |

### 2.4 Model Types Available

| Category | When to Use |
|----------|-------------|
| **LLMs/SLMs** | Broad NLP tasks, enterprise copilots, customer support, knowledge search |
| **Reasoning** | Financial analysis, scientific workflows, decision support, coding agents |
| **Multi Modal** | Marketing content creation, computer vision, multimodal copilots, document automation |
| **Coding** | Code generation, bug fixing, refactoring, developer copilots |

---

## 3. Foundation Models (LLMs/SLMs)

### 3.1 GPT Family

**GPT-5 Family (Generally Available):**
- Unified reasoning + conversation in one family
- Frontier-level code generation and explanation
- Developer controls: reasoning effort and verbosity
- Free-form function calling

**GPT-4.1 Family (Generally Available):**
- 1M token context length
- Enhanced coding for agentic workflows
- Improved instruction following

### 3.2 Claude Models

**Claude Haiku 4.5 (Public Preview):**
- Speed-first model for high-volume, low-latency tasks
- Short-form generation and quick iterations
- Cost-efficient model for simple generation

**Claude Sonnet 4.5 (Public Preview):**
- Best model for coding and agentic workflows
- Multi-step planning and complex coding tasks
- Extended thinking and tool orchestration
- 30+ hour extended autonomy

### 3.3 Grok Models

**Grok-4 (Public Preview):** Data-aware response, realtime insights, extended context window, first principles reasoning ("Think Mode")

**Grok 4 Fast (Public Preview):** Dual use reasoning/non-reasoning, correct refusal behavior, lower latency and cost vs. Grok 4

### 3.4 Open Models

**Llama 3.3 (Public Preview):** Portability/open-weights, customization, cost-efficiency

**Llama-4 Maverick (Public Preview):** Portability/open-weights, multimodal, cost-efficiency

**DeepSeek-V3 (Public Preview):** Open-weights/portability, frontier-level performance at low inference cost, customization

### 3.5 Other Foundation Models

**Mistral Large 3 (Public Preview):** Precise task instruction adherence, exceptional long-context handling, multimodal and applied reasoning

**Cohere Command A (Generally Available):** Optimized for enterprise RAG and agentic use cases, multilingual + long-context, flexible deployment

### 3.6 Foundation Models Comparison

| Model | Context Window | Pricing (Global, 1M tokens) |
|-------|---------------|------------------------------|
| GPT-5 | 400,000 | Input $1.25 / Output $10 |
| GPT 4.1 | 1,000,000 | Input $2 / Output $8 |
| Grok-4 | 250,000 | Input $5.5 / Output $27.5 |
| Grok 4 Fast | 2,000,000 | Input $0.43 / Output $1.73 |
| Llama 3.3 | 128,000 | Input $0.71 / Output $0.71 |
| Llama 4 Maverick | 1,000,000 | Input $0.25 / Output $1 |
| DeepSeek V3 | 128,000 | Input $1.14 / Output $4.56 |
| Claude Haiku 4.5 | 200,000 | Input $1.00 / Output $5.00 |
| Claude Sonnet 4.5 | 200,000 | Input $3.00 / Output $15.00 |
| Cohere Command A | 256,000 | Input $2.5 / Output $10 |
| Mistral Large 3 | 128,000 | Input $0.5 / Output $1.5 |

---

## 4. Reasoning Models

### 4.1 When to Use Foundation vs. Reasoning Models

**Foundation models:** High-speed, high-throughput applications like real-time chat; workloads requiring fast, concise responses with low latency; general purpose tasks where responsiveness and cost efficiency are key.

**Reasoning models:** Multi-step problem solving (math, logic, planning); scientific and analytic tasks; extended contexts (policy reviews, knowledge synthesis); applications needing deep understanding and orchestration.

### 4.2 Reasoning Model Details

**Claude Opus 4.1 (Public Preview):** Premium intelligence for regulated industries, ASL-3 safety, deep reasoning, superior complex problem-solving

**Claude Opus 4.5 (Public Preview):** Premium frontier model, expanded enterprise automation, Opus-level intelligence at accessible price, lead agents and frontier reasoning

**GPT-5 Pro:** Advanced coding, enterprise analysis, multimodal problem solving with unified routing

**o3:** Science and quant copilot, policy/compliance reviews, powerful multi-step reasoning, visual reasoning

**o4-mini:** Agent ops at scale, code assist, doc/policy QA, fast low-cost reasoning

**DeepSeek-R1 (Public Preview):** Transparency and control, versatility, structured reasoning and coding excellence

**MAI-DS-R1:** Multilingual with improved safety profile, maintains DeepSeek R1 reasoning performance

### 4.3 Reasoning Models Comparison

| Model | Context Window | Pricing (1M tokens) |
|-------|---------------|---------------------|
| GPT-5 Pro | 400,000 | Input $15 / Output $120 |
| o3 | 200,000 | Input $2 / Output $8 |
| o4-mini | 200,000 | Input $1.10 / Output $4.40 |
| Grok-4 | 250,000 | Input $5.5 / Output $27.5 |
| Grok 4 Fast | 2,000,000 | Input $0.43 / Output $1.73 |
| DeepSeek R1 | 128,000 | Input $1.35 / Output $5.4 |
| MAI-DS-R1 | ~163,840 | Input $1.35 / Output $5.4 |
| Claude Opus 4.1 | 200,000 | Input $15.00 / Output $75.00 |
| Claude Opus 4.5 | 200,000 | Input $5 / Output $25 |

---

## 5. Image and Video Models

### 5.1 Available Models

**Sora API (Public Preview):** Image and video editing, video playground for rapid prototyping, built-in safety guardrails

**GPT-Image 1 (Public Preview):** Maintains consistency of look and style, superior prompt alignment, built-in safety

**Flux-Pro 1.1 (Public Preview):** Better speed + quality tradeoff, versatility, cost-effective

**Flux.1 Kontext Pro (Public Preview):** Better image editing control, efficiency, strong developer/API integrations

**Cohere Rerank (Generally Available):** Drop-in semantic relevance for Search and RAG, multilingual search reordering

**Cohere Embed-v4:** True multimodal embeddings (text, images, interleaved content), Matryoshka embeddings (256-1536 dimensions), Azure-native integration

### 5.2 Image/Video Models Comparison

| Model | Pricing |
|-------|---------|
| SORA | 1080p (2-5s) - $1.30 |
| GPT-Image 1 | Input text $5, Output image $40 |
| FLUX-1.1-pro | $40/1K images |
| FLUX.1-Kontext-pro | $40/1K images |

---

## 6. Document Intelligence Models

### 6.1 Available Models

**Mistral Document AI (Public Preview):**
- Sovereign AI
- Multi-lingual and multimodal
- Efficiency and ROI
- Accurate OCR + layout, structured output, multilingual
- Pricing: $3 per 1K pages

**Azure Document Intelligence:**
- Prebuilt models for invoices, receipts, IDs, contracts
- Custom models for domain-specific documents
- Structured outputs in JSON
- Integration with Power Automate, Logic Apps, Azure Synapse
- Pricing: Free for 0-500 pages/month, $3 per 1K pages

---

## 7. Coding Models

### 7.1 Available Models

**Grok Code Fast 1 (Public Preview):** Agentic tool use and rapid prototyping, language proficiency, navigate large codebases. Pricing: Input $0.29 / Output $2 per 1M tokens.

**GPT-5 Codex (Public Preview):** Multimodal coding, AI code review, automation via Responses API. Pricing: Input $1.25 / Output $10 per 1M tokens.

**Claude Opus 4.5 (Public Preview):** Production engineering, agentic workflows, office productivity. Pricing: Input $5 / Output $25 per 1M tokens.

**Claude Sonnet 4.5:** Integration into developer workflows for automated documentation, test generation, CI/CD. Pricing: Input $3 / Output $15 per 1M tokens.

---

## 8. Deployment and Pricing

### 8.1 Offer Types

| Type | Description | Best For |
|------|-------------|----------|
| **Standard** | Easy to get started and scale; cost-effective for low to medium scale | Production workloads, development/testing, prototyping |
| **Provisioned** | High and predictable throughput; real-time scoring for large volume | Production workloads, high volume data processing, real-time applications |
| **Batch** | Lower cost processing of large volumes | Large-scale data processing, content generation at scale, LLM evaluation |

### 8.2 Deployment Locations

| Location | Description | Best For |
|----------|-------------|----------|
| **Global** | Lowest price, highest throughput, broadest availability | Global consistency, cost savings priority |
| **Data Zone** | Cross-region load balancing within geographic boundary (US or EU) | Data residency + capacity needs, compliance |
| **Regional** | Specific data processing, limited availability | Data residency compliance, low latency |

### 8.3 PTU Reservations

**Hourly:** Billed hourly per PTU, no long-term commitment. Best for pilot projects, dev/test, bursty usage.

**Azure Reservations:** Discounted cost, prepaid 1-month or 1-year term. Best for production workloads, enterprise apps, predictable costs.

Key benefits: Up to 70% savings with 1-year reservations (based on GPT-4o Global rates). Reservations provide billing discounts and do not affect runtime state. Discount is "use-it-or-lose-it." Reservations for Global, Data Zone, and Regional are not interchangeable.

---

## 9. Partner and Community Models

### 9.1 Marketplace Models

- Unmatched breadth from agile prototyping to high-scale production
- Partners include: Nixtla, Databricks, Cohere, Hugging Face, NVIDIA, Claude in Microsoft Foundry

### 9.2 Deployment Options

| Option | Description |
|--------|-------------|
| **Managed Compute** | Deploy on own Azure compute; suitable for dedicated GPU investments; supports workload predictability (100s of open models) |
| **Standard** | On-demand pay-go compute with flexible billing; great for evaluation and experimentation (30+ flagship models) |

### 9.3 NVIDIA NIM on Foundry

- Pre-built containers with CUDA and TensorRT-LLM optimization
- Improved performance and lower TCO on NVIDIA accelerated infrastructure
- Seamless pay-as-you-go purchase experience
- Enterprise support by NVIDIA with NVIDIA AI Enterprise license

### 9.4 Hugging Face Collaboration

- 11K+ open trending models from the community
- Expanded task types across text, audio, and image use cases
- OpenAI-compatible APIs for model evaluation
- Link: [aka.ms/FoundryHuggingFaceCollection](https://aka.ms/FoundryHuggingFaceCollection)

---

## 10. Model Selection and Routing

### 10.1 Model Selection Lifecycle

Model benchmarks > Model leaderboards > Automated evaluation > Model Router > AI templates > Performance monitoring > A/B experimentation

### 10.2 Model Router (Public Preview)

Choose the right LLM for diverse use cases:

- **Optimized Routing** -- dynamically selects the best model per query
- **Optimized Cost** -- up to 60% cost savings compared to GPT-4.1 only (in tests)
- **High Performance** -- maintains quality while reducing expenses

How it works:
1. Users invoke endpoint with Chat Completions or Responses API
2. Router assesses input parameters and dynamically routes to optimal model
3. Endpoint returns underlying model's response

---

## 11. Enterprise Requirements

### 11.1 Data Privacy

- Prompts and completions are not shared with model providers
- Prompts and completions are not used for training models
- Applies to both Managed Compute and Standard deployments

### 11.2 Security and Compliance

- Vulnerability scanning with Hidden Layer model scanner
- Finds embedded malware and backdoors
- Scans for common vulnerabilities and exposures
- Detects tampering and corruption across model layers

### 11.3 Azure AI Content Safety

Built-in security and safety system: User prompt > Safety System > Model > Monitoring > App response.

---

## References

- Microsoft Foundry Models catalog: [Foundry Models sold directly by Azure - Microsoft Learn](https://learn.microsoft.com/en-us/azure/ai-foundry/)
- Hugging Face Collection: [aka.ms/FoundryHuggingFaceCollection](https://aka.ms/FoundryHuggingFaceCollection)
- Fine-tuning details: [Microsoft Learn](https://learn.microsoft.com/en-us/azure/ai-foundry/)
- Source presentation: L150 Azure AI Foundry Models Pitchdeck.PPTX
