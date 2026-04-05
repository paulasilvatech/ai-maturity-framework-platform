---
title: "Azure AI Foundry L300 Pitch Deck"
description: "Level 300 comprehensive overview of Azure AI Foundry platform covering models, agent service, AI search, observability, governance, content safety, fine-tuning, and enterprise features for building AI apps and agents at scale."
author: "Paula Silva"
date: "2026-03-20"
version: "1.0.0"
status: "active"
tags: ["azure-ai-foundry", "foundry-models", "agent-service", "ai-search", "observability", "governance", "fine-tuning", "content-safety", "l300"]
source: "../../sources/references/Azure AI Foundry L300 Pitch Deck.PPTX"
artifact_type: "presentation-transcript"
client: "Grupo SURA"
---

# Azure AI Foundry L300 Pitch Deck

> Level 300 comprehensive overview of the Azure AI Foundry platform, covering the full AI development lifecycle: model selection and deployment, agent service, AI search, observability, governance, content safety, fine-tuning and distillation, developer tools, and enterprise security features.

## Change Log

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0.0 | 2026-03-20 | Paula Silva | Initial structured version from presentation transcript |

## Table of Contents

- [1. Deck Overview and Audience](#1-deck-overview-and-audience)
- [2. The Future of AI](#2-the-future-of-ai)
- [3. Azure AI Foundry Platform](#3-azure-ai-foundry-platform)
- [4. Foundry Models](#4-foundry-models)
- [5. Foundry Agent Service](#5-foundry-agent-service)
- [6. Azure AI Services and Search](#6-azure-ai-services-and-search)
- [7. Fine-Tuning and Distillation](#7-fine-tuning-and-distillation)
- [8. Enterprise Governance and Content Safety](#8-enterprise-governance-and-content-safety)
- [9. Observability and Evaluations](#9-observability-and-evaluations)
- [10. Developer Tools and Templates](#10-developer-tools-and-templates)
- [11. Momentum and Getting Started](#11-momentum-and-getting-started)
- [References](#references)

## 1. Deck Overview and Audience

| Field | Details |
|-------|---------|
| Speaker | STU (Specialist or TS) or Microsoft Spokesperson (Leader/Exec/SME) |
| Audience | AI/App Developers, Cloud Solution Architects, TDMs |
| Title | Azure AI Foundry L300 Pitch Deck |
| Length and Version | Variable, last updated June 2025 |
| Content Level | Level 300 for external and internal use |
| Deck Contacts | Courtney Brewer and Azure AI Foundry PMM Team |
| Desired Outcomes | Exploration of Azure AI Foundry platform and Azure AI Foundry trial |
| Usage Guide | Content should be leveraged for deep dives into specific areas. Share as PDF. |

### 1.1 Deck Navigation

The deck covers the following major areas:

1. **Future of AI** - Promises and challenges
2. **Azure AI Foundry** - Introduction and momentum
3. **Foundry Models** - Benchmarking, Leaderboard, Playgrounds, Model Router, Inference API, Foundry Local
4. **Multi-agent toolchain** - Prompt flow, Foundry Agent Service, Azure AI Services, Azure AI Search, Fine-tuning and Distillation
5. **Enterprise governance** - Content Safety, Observability, Evaluations, A/B experimentation, Governance controls, Red teaming, Monitoring, Tracing, Industry compliance
6. **AI innovation across landscapes** - Dev workbenches, Copilot Studio, Visual Studio, GitHub, Microsoft Fabric
7. **Use cases** - AI templates, Process multimodal content, Modernize code with agents, Automate workflows
8. **Customer insights and getting started**

## 2. The Future of AI

### 2.1 AI is Reshaping Our World

Not in years. Not in months. Right now.

### 2.2 Model Landscape Evolution

From a few foundational models to an explosion across providers:

| Provider | Notable Models |
|----------|---------------|
| OpenAI | GPT-4.5, GPT-4.1, GPT-4o, o1, o3-mini |
| Microsoft | Phi 3, Phi 4, GPT-4.1 mini, GPT-4.1 nano |
| Meta | Llama 3.1 405B, Llama 3.3 70B, Llama 3.2 3B |
| Anthropic | Claude 3 Opus, Sonnet 3.7 |
| Google | Gemini 2.5 Pro, Gemini 2.0 Flash |
| Others | DeepSeek-R1, DeepSeek-V3, Grok 3, QwQ, Mixtral 8x7B |

### 2.3 Fine-Tuning is Becoming Critical

Developer approach to models (Source: Insight Partners 2024 Survey):
- Out-of-the-box models: 29%
- Fine-tuning: 48%
- Training own model: 10%

### 2.4 The Business Case for AI

For every $1 a company invests, the return on investment is $3.7x (IDC InfoBrief, 2024).

### 2.5 Generative AI Trends

- **93%** of organizations are experimenting with multiple models
- **81%** of leaders expect agents to be integrated into their AI strategy in next 12-18 months
- **70%** of generative AI experiments have not moved to production
- **46%** of code is now written by AI, boosting developer productivity by 55%

### 2.6 Agentic AI is the New Frontier

| Yesterday | Today |
|-----------|-------|
| Answers and suggests: "What is the dress code in the office?" | Plans, reasons, and acts: "Order a laptop for a new employee" |
| Completes repetitive tasks: "Inputs new hire information into HR System" | Solves complex tasks: "Onboard 5 employees by Monday" |

### 2.7 Every Application Achieves More with AI

| Area | From | To |
|------|------|-----|
| Customer Service | Limited hours, costly routine inquiries, inconsistent quality | 24/7 availability, routine automation savings, quality standardization |
| Sales and Marketing | Generic campaigns, inefficient lead qualification | Personalized engagement, predictive lead management, dynamic selling |
| Finance and Operations | Manual data entry, post-transaction risk management | Fast reporting, real-time fraud prevention, efficient audits |
| Supply Chain | Inaccurate forecasting, cumbersome logistics | Accurate predictive forecasting, intelligent route planning |
| Human Resources | Manual slow time-to-hire, generic training | Streamlined recruitment, individualized programming |

### 2.8 Development Challenges

- Model selection and deployment
- Complex workflows
- Content safety
- Observability and governance
- Tool sprawl

## 3. Azure AI Foundry Platform

### 3.1 The AI App and Agent Factory

Design, customize, and manage AI apps and agents at scale.

### 3.2 Platform Components

| Component | Purpose |
|-----------|---------|
| Foundry Models | Model selection and deployment |
| Foundry Agent Service | Agent orchestration and hosting |
| Azure AI Search | Data retrieval and RAG |
| Foundry Observability | Monitoring and evaluation |
| Azure AI Services | Task-specific AI capabilities |
| Azure Machine Learning | ML model training |
| Azure AI Content Safety | Safety and content filtering |
| Security and Governance | Enterprise security controls |

### 3.3 Azure AI Foundry API and SDK

A unified AI development toolchain that:
- Simplifies coding
- Improves development productivity
- Enables organizations to responsibly scale AI applications and agents

Download the SDK: [aka.ms/aifoundrysdk](https://aka.ms/aifoundrysdk)

### 3.4 SDK Capabilities

1. Create an AI project to connect services and data
2. Use a common inferencing API for Azure AI Foundry Models
3. Unlock insights with Azure AI Foundry Agent Service
4. Automatically take actions, including self-correct
5. Integrate existing data and services (Bing Search, Azure AI Search, Microsoft SharePoint, Microsoft Fabric)
6. Deploy apps to Azure using pre-built AI templates

### 3.5 Build Agents Your Way

| Tool | Audience | Description |
|------|----------|-------------|
| Visual Studio / GitHub | Pro-code | Commercial AI solutions |
| Copilot Studio | Low-code | Managed environment for AI business process automation |
| Azure AI Foundry | Comprehensive | Models, tools, and services for AI apps and agents at scale |
| Microsoft Fabric | Data platform | Complete data platform to accelerate AI innovation |

### 3.6 AI Development Lifecycle

Prompt Engineering or Fine-tuning leads to Retrieval Augmented Generation leads to Safe Rollout/Staging, with iterative loops.

### 3.7 Development Platform

Azure AI Foundry offers an end-to-end developer experience with:
- Foundry portal
- Visual Studio Code
- Azure Monitor
- GitHub
- Microsoft 365 Agent Toolkit
- Azure DevOps

### 3.8 Microsoft Runs on Azure AI Foundry

Microsoft Copilot, Microsoft 365 Copilot, Microsoft Security Copilot, GitHub Copilot, DAX Copilot all run on Azure AI Foundry.

## 4. Foundry Models

### 4.1 Azure AI Foundry Models

Offering **11,000+ frontier and open models** -- Every Model, Every Use Case, One Platform.

Key features: Microsoft Phi Family, Unified access, Scalable deployment, Enterprise-ready.

### 4.2 Deployment Types

**Models hosted and sold by Microsoft:**
- Deployment Types: Standard, Provisioned Throughput, Batch (50% off)
- Deployment Locations: Global, Data Zone (US and EU), 28 Regions

**Other Foundry Models (Partner and Community):**
- Deployment Types: Standard, Managed Compute
- Deployment Locations: Global, Data Zones, Regional

### 4.3 Model Selection Simplified

| Phase | Tools |
|-------|-------|
| Select the best model | Model Router, Model benchmarks, Model leaderboards, AI templates |
| Continue using the best model | A/B experimentation, Automated evaluation, Performance monitoring, Model inference API |

### 4.4 Benchmarking and Leaderboards

- **Benchmarking:** Simplify model selection by reviewing and comparing AI model performance
- **Leaderboard:** Identify top-performing AI models across different categories and tasks

### 4.5 Model Router

Automatically select optimal models for a specific task or query in real-time:
- Prompt optimized routing
- Reduce overall costs
- Higher performance
- Higher quality when trained on your data

Supports Pre-Trained Router and Tuned Router options.

### 4.6 Model Inference API

A single, consistent API and endpoint for accessing Azure AI Foundry Models through developer tools and workspaces.

### 4.7 Key Model Offerings

| Category | Description |
|----------|-------------|
| Azure OpenAI | Latest multimodal and reasoning models from OpenAI with same-day availability |
| Microsoft Phi | Compact, cost-effective, low-latency models from cloud to edge |
| Foundry Labs | Experiment with latest AI research from Microsoft |
| NVIDIA NIM | Deploy NVIDIA NIM microservices |

### 4.8 Foundry Local

Comprehensive support for managing models, agents, and their components on Windows and macOS devices:
- Accelerate on-device inferencing
- Ship local AI apps, not just explore
- Bring the power of Azure AI Foundry locally

## 5. Foundry Agent Service

### 5.1 Overview

Securely customize, deploy, and scale AI agents. Multi-agent workflows, open and interoperable tooling, trust and enterprise security.

### 5.2 Agentic AI to Erase Developer Toil

| Pain that steals developer time | What an agentic pattern unlocks |
|--------------------------------|-------------------------------|
| Unstructured content glut | Multimodal + speech agents auto-ingest and label |
| Repetitive knowledge packaging | LLM-powered compose agents with brand guardrails |
| Reference/link curation | Retrieval-augmented agents pull fresh, deduped refs |
| Metadata upkeep | Knowledge-graph agent enriches and re-uses data |
| Quality and compliance checks | Policy-enforcing guard-agents catch issues early |
| Analytics and feedback loops | Observability agent emits unified metrics, auto-tunes prompts |

### 5.3 Agent Service Architecture

| Layer | Components |
|-------|-----------|
| Foundry Models | Azure OpenAI, Microsoft Phi, Others, Foundry Local, Fine-tuned models, BYO models |
| Foundry Agent Service | Agent Catalog, Managed Service, Managed Memory, Auth integration, Code execution, File Search |
| Agent protocols and APIs | Assistants API, Responses API, Activity Protocol, A2A*, Agent Protocol* |
| Tools | Built-in (Bing, Azure AI Search, SharePoint, Microsoft Fabric, Cosmos, Logic Apps, Azure Functions), Custom (OpenAPI, MCP) |
| Foundry Observability | Logging and Tracing, Monitoring, Evaluation, Experimentation |
| Governance | Network isolation, Identity, Access control, Data protection, Policies, Compliance, Cost management |
| Safety | Azure AI Content Safety, Enterprise Security, Risk and Safety Evaluations, Prompt Shields, Groundedness Detection |

### 5.4 Enterprise Features

| Feature | Details |
|---------|---------|
| Models | Azure OpenAI (o1, o3-mini, GPT-4.1, 4o), Azure Direct Models (Llama, Mistral, Cohere) |
| Tools | Knowledge tools, Action tools (Logic Apps*, Azure Functions, OpenAPI) |
| Trust | BYO-file storage, BYO-search index, BYO-virtual network, BYO-thread storage, OBO authentication, Content filtering |

### 5.5 Multi-Agent Workflows

Connected agents and multi-agent orchestration powered by Semantic Kernel.

### 5.6 Microsoft Agent Framework

Semantic Kernel + AutoGen: A unified SDK for enterprise agentic systems.
- **Semantic Kernel:** Full SDK for single agents, extensible for multi-agents
- **AutoGen:** Powerful multi-agent research framework with prebuilt orchestration patterns

### 5.7 Interoperability Protocols

**Import external agents:** Assistants API, Responses API*, Activity protocol*, A2A*, Agent protocol (coming soon), MCP*

**Expose externally:** Assistants API, Responses API (coming soon), Activity protocol (coming soon), A2A, Agent protocol (coming soon), MCP*

*Available with Semantic Kernel

### 5.8 Responses API (Preview)

Single API that interacts with code interpreter, function calling, file search, and computer use agents.

### 5.9 Computer Use Agents (CUA)

Navigate software interfaces, execute tasks, and automate complex workflows through natural language commands.

## 6. Azure AI Services and Search

### 6.1 Azure AI Services

Customize agents with out-of-the-box APIs and multimodal models:
- Accelerated time-to-value
- Seamless integration to AI apps and agents
- Launch faster, with confidence

Key services:
- **Voice Live API:** Redefine agent communications with advanced, real-time voice
- **Content Understanding:** Create with documents, audio, images, video, and text

### 6.2 Azure AI Search

Use data, wherever it resides, to support Retrieval Augmented Generation (RAG) at scale:
- State-of-the-art ranking
- Automatic indexing
- All data welcome

**Data sources supported:**
- Microsoft: OneLake, Azure Cosmos DB, Azure DB for PostgreSQL, Azure SQL, Azure Blob, Local Files
- Third-party: MongoDB, Redis, AWS S3, Pinecone, Elasticsearch

### 6.3 Agentic Retrieval

Multi-turn planning, retrieval, and synthesis in Azure AI Search.

### 6.4 RAG Data Pipeline

End-to-end, integrated data prep and processing:

| Stage | Capabilities |
|-------|-------------|
| Ingest | OneLake, Blob Storage, ADLSv2, SQL DB, CosmosDB, Incremental change tracking |
| Extract | PDFs, Office docs, Image files, Nested images, Document layout JSON/CSV/Markdown |
| Chunk | Fixed-size splitting, AI Document Intelligence layout, Propagate document metadata |
| Embed | Image to vector, Text to vector, Embeddings from OpenAI/AI Vision/model catalog |
| Index | Document index, Chunk index, or Both |
| Query | Boosting, Weighting, Thresholding |

## 7. Fine-Tuning and Distillation

### 7.1 Fine-Tuning in Azure AI Foundry

Adapt Foundry Models for specific tasks or datasets:
- Enhance performance and accuracy for specific use cases
- Reduce consumption costs and improve AI efficiency
- Lower latency
- Reduce bias and avoid hallucinations

### 7.2 Fine-Tuning Techniques

| Category | Techniques |
|----------|-----------|
| Domain Adaptation | Full Fine-tuning, PEFT (Parameter-efficient Fine-tuning), Prefix Tuning, LoRA/QLoRA, Spectrum |
| Alignment | Instruction Tuning, Preference Alignment (RLHF/PPO, DPO, GRPO) |
| Approach | Supervised fine-tuning, Reinforcement fine-tuning |

### 7.3 RAFT (Retrieval Augmented Fine-Tuning)

Fine-tuning for better RAG using domain-specific datasets:
1. Seed data (Q&A references)
2. LLM generates synthetic questions and answers
3. Training data includes golden documents and distractor documents
4. Fine-tuning produces a model with better RAG capability

References:
- Paper: https://arxiv.org/abs/2403.10131
- Blog: https://techcommunity.microsoft.com/t5/ai-ai-platform-blog/retrieval-augmented-fine-tuning-use-gpt-4o-to-fine-tune-gpt-4o/ba-p/4248861

### 7.4 Distillation

Transfer knowledge from a larger, more complex model to a smaller, more efficient model.

### 7.5 Stored Completions for Distillation

Capture conversation history from chat completion sessions to use as datasets for evaluations and fine-tuning using the `store=True` parameter.

## 8. Enterprise Governance and Content Safety

### 8.1 Generative AI Risk Management

- Lack of observability limits performance optimization
- Emerging AI threats and vulnerabilities
- Privacy, security, and compliance complexity

### 8.2 Content Safety

Drive innovation with a built-in, comprehensive safety system:
- Monitor and discover risks in apps and agents
- Intervene and protect resources automatically
- Govern agent behavior and enforce policies

**Safety system components:** System message, Prompt shields, Microsoft Purview, Custom categories and blocklists, Groundedness Detection and Correction, Task adherence, Microsoft Defender.

**Capabilities:** Multimodal filtering, Customized systems, Prompt shielding, Protected materials detection.

### 8.3 Content Safety Guardrails

Categories covered: Violent, Self-harm, Sexual, Abuse, Hate and unfairness, Prompt injection, Ungrounded attributes, Protected materials, Agent-specific task adherence.

### 8.4 Trust Ecosystem

| Area | Service |
|------|---------|
| Secure Access | Microsoft Entra |
| Regulation Compliance | Microsoft Purview |
| Policy and Controls | Microsoft Purview, Microsoft Intune, Azure AI Content Safety |
| Data Security | Microsoft Purview |
| Threat Detection | Microsoft Defender |

### 8.5 Responsible AI Principles

Microsoft's six AI principles (adopted 2018): Fairness, Reliability and Safety, Privacy and Security, Inclusiveness, Transparency, Accountability.

### 8.6 Microsoft Copyright Customer Commitment

Protection for customers using Microsoft AI services.

## 9. Observability and Evaluations

### 9.1 Azure AI Foundry Observability

Govern, monitor, and optimize the AI development lifecycle:
- **Model selection and evaluation:** Continuously evaluate generative AI apps and models
- **Governance and Red Teaming:** Enterprise-grade security, compliance, and governance
- **Monitoring and improvement:** Real-time monitoring and optimization

### 9.2 End-to-End Observability

**Observability tools:** Evaluation, Experimentation, CI/CD Automation, Prompt management, Monitoring, Tracing and Debugging

**Governance tools:** Projects, Connected Resources, Models and endpoints, Users, Quota, Compute

### 9.3 AI Governance Workflow

1. Intake/Register Use Case
2. Risk/Policy Mapping
3. Azure AI Foundry Evaluation SDK (Quality and Safety Evaluators)
4. Archive Eval Results as Evidence

### 9.4 Evaluation Metrics

**Quality:** Groundedness, Coherence, Fluency, Relevance, Retrieval Score, Similarity, NLP Metrics

**Risk and Safety:** Jailbreak Defect, Hate and Unfairness, Sexual, Violence, Self-Harm, Protected Material

**Agents:** Intent Resolution, Tool Call Accuracy, Task Adherence, Response Completeness

### 9.5 Evaluation Best Practices

- Multiply your datasets and metrics
- Evaluate systematically using GenAIOps
- Review results as a team with multiple points of view

## 10. Developer Tools and Templates

### 10.1 AI Templates

Get started quickly with customizable AI templates:
- Unlock insights from conversational data
- Get started with AI chat and AI agents
- Create a conversational agent
- Generate documents from your data
- Improve client meetings with agents
- Process multi-modal content
- Modernize your code with agents
- Automate workflows with multi-agents
- Deploy your AI application in production

### 10.2 Azure Developer CLI

Local dev environment to the cloud in a single step with `azd up`.

### 10.3 Accessibility

Empower developers of all abilities to thrive in the age of AI.

## 11. Momentum and Getting Started

### 11.1 Azure AI Foundry Momentum

| Metric | Value |
|--------|-------|
| Enterprises and digital natives | 70K |
| Tokens in Q3 | 100T |
| Customers on Foundry Agent Service | 10K |
| Downloads of Azure Phi on Foundry Models | 38M |
| Foundry Models | 11K |
| Daily enterprise search queries | 2B |
| Market position | #1 leader in Gartner CAIDS and DSML |

### 11.2 ROI with Azure AI Foundry

Dragon Copilot signals loop example: Model accuracy comparison leads to model choice, automated metrics, customer feedback, then distillation and post-training through multiple fine-tuned model versions, achieving +50% improvement through observability.

### 11.3 Call to Action

- Explore Azure AI Foundry: [ai.azure.com](https://ai.azure.com)
- Download the SDK: [aka.ms/aifoundrysdk](https://aka.ms/aifoundrysdk)
- Review documentation: [aka.ms/AzureAI](https://aka.ms/AzureAI)

## References

1. Azure AI Foundry L300 Pitch Deck (Microsoft Internal, Level 300)
2. Azure AI Foundry Documentation: https://aka.ms/AzureAI
3. Azure AI Foundry SDK: https://aka.ms/aifoundrysdk
4. IDC InfoBrief: Business Opportunity of AI, November 2024
5. Work Trend Index Annual Report, 2025
6. Insight Partners 2024 Survey of enterprise tech leaders
7. Deloitte: GenAI and the future enterprise, October 2024
8. RAFT Paper: https://arxiv.org/abs/2403.10131
