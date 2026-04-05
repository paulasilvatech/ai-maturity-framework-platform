---
title: "BRK155 - Azure AI Foundry: The AI App and Agent Factory"
description: "Microsoft Build keynote session covering Azure AI Foundry as the comprehensive platform for building AI apps and agents, including Foundry Models, Foundry Agents, Observability, and enterprise features."
author: "Paula Silva"
date: "2026-03-20"
version: "1.0.0"
status: "active"
tags: ["azure-ai-foundry", "foundry-models", "foundry-agents", "observability", "semantic-kernel", "multi-agent", "build-2025"]
source: "../../sources/references/BRK155 - Azure AI Foundry The AI app and Agent Factory.pptx"
artifact_type: "presentation-transcript"
client: "Grupo SURA"
---

# BRK155 - Azure AI Foundry: The AI App and Agent Factory

> Microsoft Build keynote session presenting Azure AI Foundry as the comprehensive AI app and agent factory, covering Foundry Models (11,000+ models), Foundry Agents with multi-agent orchestration, Foundry Observability, and the end-to-end development lifecycle with enterprise security.

## Change Log

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0.0 | 2026-03-20 | Paula Silva | Initial structured version from presentation transcript |

## Table of Contents

- [1. Session Overview](#1-session-overview)
- [2. The AI Factory Concept](#2-the-ai-factory-concept)
- [3. Foundry Models](#3-foundry-models)
- [4. Foundry Agents](#4-foundry-agents)
- [5. Foundry Agent Service Enterprise Features](#5-foundry-agent-service-enterprise-features)
- [6. Interoperability and Protocols](#6-interoperability-and-protocols)
- [7. Foundry Observability](#7-foundry-observability)
- [8. Building Agents Your Way](#8-building-agents-your-way)
- [9. ROI and Momentum](#9-roi-and-momentum)
- [10. Getting Started](#10-getting-started)
- [References](#references)

## 1. Session Overview

**Presenters:**
- Yina Arenas, VP Azure AI Foundry
- Scott Hanselman, VP Developer Community

**Event:** Microsoft Build (BRK155)

## 2. The AI Factory Concept

### 2.1 From AI to AI Factory

Azure AI Foundry is your AI app and agent factory -- a comprehensive platform for building, deploying, and managing AI applications and agents at scale.

### 2.2 Real-World Example: Hanselminutes Podcast Factory

20 years, 990+ podcast episodes, approximately 1000 hours of raw audio. The podcast production workflow includes:

- **Guest intake:** Collect bio, socials, pronunciation guide, schedule, collect release forms
- **Preparation and Recording**
- **Editing**
- **Packaging:** Export audio, write show notes, generate transcript
- **Publishing**
- **Promotion:** Generate social media copy, localization
- **Archival**

### 2.3 Agentic AI to Erase Toil at Scale

| Pain that steals time | Why it is hard without AI | What an agentic pattern unlocks |
|----------------------|--------------------------|-------------------------------|
| Unstructured content glut (audio, video, docs) | Manual search/transcription; brittle regex | Multimodal + speech agents auto-ingest and label |
| Repetitive knowledge packaging (show notes, docs, FAQs) | Copy-paste drudgery, style drift | LLM-powered compose agents with brand guardrails |
| Reference / link curation | Scattered sources, stale links | Retrieval-augmented agents pull fresh, deduped refs |
| Guest and topic metadata upkeep | Hand-entered bios, errors | Knowledge-graph agent enriches and re-uses data |
| Quality and compliance checks | Spot-checking by humans | Policy-enforcing guard-agents catch issues early |
| Analytics and feedback loops | Siloed dashboards | Observability agent emits unified metrics, auto-tunes prompts |

### 2.4 Agentic Podcast Factory Architecture

Multi-agent system with voice-enabled orchestrator:
- **Guest intake:** Guest sourcing, Bio generator, Scheduler
- **Packaging:** Transcript generator, Show notes generator, Link resolver
- **Promotion:** Social copy generator, Content localizer, Scheduler

## 3. Foundry Models

### 3.1 Model Landscape Evolution

From a few foundational models (GPT-4, GPT-4 Turbo, GPT-3.5 Turbo) to an explosion of models across providers:

| Provider | Notable Models |
|----------|---------------|
| OpenAI | GPT-4.5, GPT-4.1, GPT-4o, o1, o3-mini |
| Microsoft | Phi 3, Phi 4, GPT-4.1 mini, GPT-4.1 nano |
| Meta | Llama 3.1 405B, Llama 3.3 70B, Llama 3.2 3B |
| Anthropic | Claude 3 Opus, Sonnet 3.7 |
| Google | Gemini 2.5 Pro, Gemini 2.0 Flash |
| Others | DeepSeek-R1, Grok 3, QwQ, Mixtral 8x7B |

### 3.2 Azure AI Foundry Models

Offering **11,000+ frontier and open models** -- Every Model, Every Use Case, One Platform.

### 3.3 Related Sessions

| Topic | Session Code |
|-------|-------------|
| Azure AI Foundry Models | BRK174 |
| Model Router | BRK178 |
| New Fine-Tuning Capabilities | BRK150 |
| Foundry Local | BRK146 |
| Azure OpenAI | BRK173 |
| Multimodal models | BRK170 |
| Reasoning models | BRK171 |
| Optimizing Gen AI apps | BRK178 |

## 4. Foundry Agents

### 4.1 What is an Agent?

An agent consists of:
- **LLM** - The language model for reasoning
- **Instructions** - Directives guiding behavior
- **Tools** - Capabilities for taking actions

Input goes in, tool calls happen, output comes out.

### 4.2 Multi-Agent Workflows

- **Connected agents:** Give one agent the abilities of another
- **Multi-agent orchestration:** Declaratively orchestrate multiple agents, powered by Semantic Kernel

### 4.3 Azure AI Foundry Agent Service

**Session:** BRK149

Generally available. Orchestrate and host single and multi-agent workflows.

## 5. Foundry Agent Service Enterprise Features

### 5.1 Trust and Security

Customer control over data, networking, and security:
- BYO-file storage
- BYO-search index
- BYO-virtual network*
- BYO-thread storage*
- Auth integration

### 5.2 Model Choice

Model choice and flexibility with Foundry Models:
- Azure OpenAI: GPT-4o, GPT-4o mini, etc.
- Llama 3.1-405B-Instruct
- Mistral Large
- Cohere-Command-R-Plus

### 5.3 Tools

Richest set of enterprise connectivity:
- **Knowledge tools:** File search, Azure AI Search, Bing, SharePoint, Fabric
- **Action tools:** Logic Apps*, Azure Functions, OpenAPI

## 6. Interoperability and Protocols

### 6.1 Foundry Agents Service Interop

**Import external agents:**
- Assistants API, Responses API*, Activity protocol*, A2A*, Agent protocol (coming soon), MCP*

**Expose your agent externally:**
- Assistants API, Responses API (coming soon), Activity protocol (coming soon), A2A, Agent protocol (coming soon), MCP*

*Available with Semantic Kernel

### 6.2 Related Sessions

| Topic | Session Code |
|-------|-------------|
| Azure AI Foundry Agent Service | BRK149 |
| Azure AI Content Understanding | BRK169 |
| Agentic Retrieval in Azure AI Search | BRK142 |
| Voice Live API in Azure AI Speech | BRK144 |
| Azure AI Foundry API and SDK | BRK154 |
| Visual Studio Code Extension | BRK117 |
| Semantic Kernel + AutoGen | BRK148 |

## 7. Foundry Observability

### 7.1 End-to-End Workflow Alignment

Powers visibility, monitoring, and optimization across the entire AI development lifecycle:

- **Plan** and **Develop**
- **Evaluate** and **Monitor**
- **Operate** and **Govern**
- **Mitigate** and **Optimize**

### 7.2 End-to-End Security

Security for your AI investments spanning your entire digital estate.

### 7.3 Related Sessions

| Topic | Session Code |
|-------|-------------|
| Azure AI Foundry Observability | BRK168 |
| Security and Governance | BRK145 |

## 8. Building Agents Your Way

### 8.1 Development Spectrum

| Tier | Approach | Tool |
|------|----------|------|
| IaaS (Infrastructure-as-a-Service) | Code handling every detail | Azure AI Infrastructure |
| IaaS | Bring your own frameworks | Custom frameworks |
| PaaS (Platform-as-a-Service) | Code with managed services | Azure AI Foundry Agent Service |
| SaaS (Software-as-a-Service) | Drag and drop UI building | Copilot Studio |

Platform integrations, ease-of-use, and development speed increase from IaaS to SaaS. Control, visibility, and customization increase from SaaS to IaaS.

## 9. ROI and Momentum

- **70,000+** organizations using Azure AI Foundry today
- ROI = return on your effort

## 10. Getting Started

### 10.1 Call to Action

- Explore Azure AI Foundry: [ai.azure.com](https://ai.azure.com)
- Download the SDK: [aka.ms/aifoundrysdk](https://aka.ms/aifoundrysdk)
- Review documentation: [aka.ms/AzureAI](https://aka.ms/AzureAI)
- Take the Azure AI Learn Course: [aka.ms/CreateAgenticAISolutions](https://aka.ms/CreateAgenticAISolutions)
- Read more about what's new: [aka.ms/Build25/HeroBlog/Foundry](https://aka.ms/Build25/HeroBlog/Foundry)

### 10.2 Developer Community

- Discord: [aka.ms/ai/discord](https://aka.ms/ai/discord)
- GitHub Discussions: [aka.ms/azureaifoundry/forum](https://aka.ms/azureaifoundry/forum)

## References

1. BRK155 Session - Azure AI Foundry: The AI App and Agent Factory (Microsoft Build)
2. Azure AI Foundry Documentation: https://aka.ms/AzureAI
3. Azure AI Foundry SDK: https://aka.ms/aifoundrysdk
4. Build 2025 Foundry Blog: https://aka.ms/Build25/HeroBlog/Foundry
