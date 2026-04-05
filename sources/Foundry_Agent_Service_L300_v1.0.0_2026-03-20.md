---
title: "Foundry Agent Service - L300 Pitch Deck"
description: "L300 technical deep-dive on Azure Foundry Agent Service covering agentic AI concepts, customer success stories, agent architecture patterns, multi-agent workflows, the Agent Factory platform, and enterprise deployment options across IaaS, PaaS, and SaaS."
author: "Paula Silva"
date: "2026-03-20"
version: "1.0.0"
status: "active"
tags:
  - Foundry Agent Service
  - Agentic AI
  - Azure AI Foundry
  - Multi-Agent Systems
  - Semantic Kernel
  - AutoGen
  - Copilot Studio
  - MCP
  - Agent Patterns
  - Enterprise AI
  - Grupo SURA
---

# Foundry Agent Service - L300 Pitch Deck

> This document provides an L300 technical deep-dive on Azure Foundry Agent Service, covering the business case for agentic AI, customer success stories, agent architecture and design patterns, the Agent Factory platform, multi-agent workflows, and enterprise deployment options spanning IaaS, PaaS, and SaaS tiers.

## Change Log

| Version | Date       | Author       | Changes         |
|---------|------------|--------------|-----------------|
| 1.0.0   | 2026-03-20 | Paula Silva  | Initial version |

## Table of Contents

- [1. Presentation Metadata](#1-presentation-metadata)
- [2. The Problem: Business Processes Today](#2-the-problem-business-processes-today)
- [3. Introducing Agentic AI](#3-introducing-agentic-ai)
- [4. Customer Success Stories](#4-customer-success-stories)
- [5. Building Agentic Applications](#5-building-agentic-applications)
- [6. Foundry Agent Service](#6-foundry-agent-service)
- [7. The Agent Factory Platform](#7-the-agent-factory-platform)
- [8. Deployment Options](#8-deployment-options)
- [9. Common Agentic Patterns](#9-common-agentic-patterns)
- [10. References](#10-references)

## 1. Presentation Metadata

| Field | Details |
|---|---|
| Speaker | ATU, STU (Specialist or TS), GBB, CSA or Microsoft Spokesperson |
| Audience | AI/App Developers, Cloud Solution Architects, TDMs |
| Title | Foundry Agent Service L300 Pitch Deck |
| Content Level | Level 300 for external and internal use |
| Deck Contacts | Takuto Higuchi, Sunita Kannan |
| Desired Outcome | Microsoft Foundry free trial |
| Last Updated | November 10, 2025 |

**Usage Note:** Content should be leveraged for deep dives into specific areas. May be used as self-serve deck. Share as PDF to customers/partners to reduce file size and ensure notes are not visible.

## 2. The Problem: Business Processes Today

### 2.1 Before AI Agents: Knowledge Retrieval Only

Today, many customers use generative AI for knowledge retrieval (RAG). A customer support scenario illustrates the limitations:
- Customer reports issue via email, call, or message
- Support agent searches internal knowledge base
- AI provides diagnostic information but the downstream process remains manual

### 2.2 Brittle Downstream Processes

Most downstream processes still require significant human involvement:
- **RPA breaks** whenever UI is updated or changed
- **Automation cannot self-heal** or handle novel cases
- **Employees waste time** structuring data manually
- **Complex logic** needed to handle unexpected edge cases
- **Nearly all automation** starts with forms over data, which is slow and error-prone

### 2.3 Challenges with Current GenAI

- Select the best model in a fast-evolving landscape
- Lack of streamlined tools for orchestrating AI agents
- Complex enterprise workflows with data across different sources
- Cost management and scalability of generative AI models
- Continuously monitor and optimize AI apps and agent performance

## 3. Introducing Agentic AI

### 3.1 How AI Agents Transform Automation

**After AI Agents:**
- LLMs update RPAs if the UI updates or changes (vs. RPA breaking)
- Tool-calling LLMs can self-heal or handle novel cases (vs. inability to adapt)
- LLMs spend little time structuring data (vs. employees wasting time)
- Combined with system events, fully automated business processes become possible

### 3.2 The Paradigm Shift

| From | To |
|---|---|
| Single model | Multi-model |
| Assistants that respond | Multi-agent systems that act |
| Isolated chat experience | Integrated system workflows |
| Human-in-the-loop | Human-and-agent collaboration |
| Conversation interfaces | Operational intelligence |

Organizations that master agents can automate multi-step workflows, integrate deeply with systems, reduce cost and cycle time, and deliver new business models.

### 3.3 What is an Agent?

An agent consists of: LLM + Instructions + Tools = Agent (Input -> Tool calls -> Output)

Unlike previous tools, AI Agents can **reason** (planning), **act** (tool calling), and **learn** (memory).

### 3.4 Agentic Components

- **Reasoning (Planning):** Go beyond transcriptions and slot filling; agents deduce the "why"
- **Acting (Tool Calling):** Agents chain multiple tool calls to complete requests
- **Learning (Memory):** Only make a mistake once; recall prior experiences

### 3.5 Agent Complexity Spectrum

| Level | Type | Capabilities |
|---|---|---|
| Simple | Chatbots | Answer questions with RAG (Knowledge tools) |
| Medium | Copilots | Perform actions on-behalf-of users with human supervision (+ Action tools) |
| Advanced | Automated agents | Automatically complete tasks as background jobs (+ Triggers) |

### 3.6 Market Adoption

- **1.3 billion** AI agents projected by 2028
- **82%** of organizations intend to integrate agents within 1-3 years
- **90%** of enterprise software engineers will utilize AI code assistants by 2028
- **14,000+** organizations using Foundry Agent Service today

## 4. Customer Success Stories

### 4.1 Sales and Marketing Support (Fujitsu)

Fujitsu developed an AI agent incorporating expertise of top sales professionals:
- Analyzes customer and sales performance data for trends and actionable insights
- Gathers competitive intelligence to tailor proposals
- Automatically generates polished sales proposal slides
- **67% increase** in productivity for sales proposal creation

### 4.2 Internal IT Ticket Management (NTT Data)

Multi-agent system automating internal IT ticketing:
- Support Agent, Ticket Creation Agent, Classification Agent, Routing Agent
- Handles self-service, ticket creation, classification, routing, and resolution
- Integrates with ITSM and escalates to support teams when needed

### 4.3 Customer Support and Engagement (Commerzbank)

Banking avatar for natural spoken language customer interactions:
- Scans images for identity and billing confirmation
- Performs account transfers with function calling
- Analyzes historical conversations for risk assessment

### 4.4 Multi-Agent Renewal Automation (Gainsight)

Multi-agent solution for customer license renewals:
- Orchestration agent initiates the process
- Insight agent assesses renewal likelihood via Dynamics 365
- Strategy agent creates renewal plan
- Supervisor and communication agent ensure compliance and send renewal email

### 4.5 AI-Driven Security Automation (ContraForce)

AI-powered Agentic Security Delivery Platform (ASDP):
- MDR agent filters false positives, executes responses, preserves institutional knowledge
- **80% of repetitive triage tasks automated**
- Frees analysts to focus on high-impact work

### 4.6 Automotive Engineering (BMW)

Multi-agent AI for automotive development:
- Specialized agents query MDR telemetry (including KQL-powered exploration)
- Agents correlate anomalies across systems and draft structured reports
- Microsoft Agent Framework coordinates collaboration

## 5. Building Agentic Applications

### 5.1 Build Agents Your Way

Three tiers of agent development:

| Tier | Platform | Characteristics |
|---|---|---|
| IaaS | GPUs and Containers | Full control, code handling every detail, bring your own frameworks |
| PaaS | Microsoft Foundry Agent Service | Code with managed services, visibility and customization |
| SaaS | Copilot Studio | Drag and drop UI building, instant agent runtime |

### 5.2 Comparison

| Feature | GPUs and Containers | Foundry Agent Service | Copilot Studio |
|---|---|---|---|
| Tool calling orchestration | Full control | Choose your AI model | Fully-managed |
| Conversation storage | Custom storage | BYO-storage (Cosmos DB) | Fully-managed |
| Pricing | Per token + compute | Per token | Per message |
| Development environment | VS Code + GitHub | VS Code + GitHub + Foundry portal | Copilot Studio |

### 5.3 In Each Case

You always provide a model, instructions, and tools - regardless of the deployment tier chosen.

## 6. Foundry Agent Service

### 6.1 Core Capabilities

Build, connect, and scale intelligent agents - open, integrated, and enterprise-ready:
- **Connected Intelligence Everywhere:** 1,400+ pre-built connections and MCP tools
- **Enterprise Trust and Reach:** BYO-resources, VNet, Encryption, Guardrails, Entra Agent ID, Observability
- **Open by Design:** Streamline development with native IDE experiences

### 6.2 Managed Runtime

- Hosted Agents with Managed Memory and Managed Thread
- Agent Catalog
- Models: Azure OpenAI, Llama, Mistral, Grok, Flux, and 11,000+ models

### 6.3 Industry-Leading APIs

| API Layer | Capabilities |
|---|---|
| OpenAI Responses API | Core API primitive for agentic applications |
| Azure OpenAI Responses API | + Enterprise-grade security and compliance, 99.9% SLA |
| Foundry Agent Service | + BYO-resources, support for other Foundry Models/Tools, managed memory, multi-agent workflows, hosted agents, built-in evaluation and observability, one-click publishing to M365 |

### 6.4 Knowledge and Tools

**Knowledge Sources:** SharePoint, Bing, OneLake, Cosmos DB, PostgreSQL, Blob Storage

**Action Tools:** Azure Functions, MCP servers, + 1,400+ connectors to business applications

### 6.5 Security and Governance

- VNET, BYO-resources, AI Gateway
- Entra Agent ID, AI red teaming
- Access controls, Data classification, Policies, Compliance

### 6.6 Deploy Anywhere

- Foundry Local (on-device)
- On-premises
- Multi-cloud
- Microsoft 365 Copilot, Teams, Agent 365

## 7. The Agent Factory Platform

### 7.1 Six Pillars

1. **AI app and agent orchestration:** Declarative agents, hosted agents, workflow agents, built-in memory, agent controls, channel integration, open frameworks and protocols
2. **Models:** Azure OpenAI, Anthropic Claude, Meta Llama, DeepSeek, Mistral AI, xAI Grok, Black Forest Labs, Microsoft Phi
3. **Knowledge and Tools:** SharePoint, Bing, OneLake, Cosmos DB, PostgreSQL, Blob Storage, Azure Functions, MCP server, + 1,400+ connectors
4. **Observability and Controls:** Tracing/logging, Evaluations, Monitoring, Quality/Safety/Security, Cost and Throughput, Compliance
5. **Security and Governance:** VNET, BYO-resources, AI Gateway, Entra Agent ID, AI red teaming, Access controls, Data classification, Policies
6. **Deploy Anywhere:** Foundry Local, On-prem, Multi-cloud, M365 Copilot, Teams, Agent 365

### 7.2 Open by Design

Integrate agents into existing apps with agent frameworks:
- Microsoft Agent Framework
- CrewAI
- LangGraph
- Host custom code agents in the runtime

## 8. Deployment Options

### 8.1 SaaS: Copilot Studio

Build, manage, and secure AI agents quickly in a fully managed service on top of Microsoft 365. Build and deploy agents quickly without worrying about infrastructure.

### 8.2 PaaS: Foundry Agent Service

Build agents on a managed service on top of your own Azure resources:
- Security, compliance, and governance built in
- Native IDE experiences (VS Code, GitHub)
- Complete signals management layer with Microsoft Security integrations

### 8.3 IaaS: GPUs and Containers

Full control with OSS LLMs and frameworks. Bring your own infrastructure for maximum customization.

## 9. Common Agentic Patterns

### 9.1 Use Case Categories

Based on the presentation's content kit structure:
1. Identifying the Problem (business process automation)
2. Customer support and engagement
3. Sales and marketing support
4. Internal IT operations
5. Multi-agent renewal and lifecycle management
6. Security automation
7. Engineering and technical knowledge management

### 9.2 Golden Path Architectures

Reference architectures are provided for common agentic patterns to accelerate enterprise adoption.

## 10. References

- What Are AI Agents, and How Do They Help Businesses?
- Microsoft Foundry Portal: https://ai.azure.com
- Microsoft Agent Framework documentation
- Semantic Kernel documentation
- AutoGen documentation
- Copilot Studio: https://copilotstudio.microsoft.com
- Source Presentation: Foundry Agent Service L300 Pitch Deck.PPTX
