---
title: "Microsoft Agent Framework L150"
description: "Overview of the Microsoft Agent Framework, an open-source engine for building and orchestrating intelligent AI agents with enterprise-ready foundations, multi-agent orchestration patterns, and cloud-agnostic deployment."
author: "Paula Silva"
date: "2026-03-20"
version: "1.0.0"
status: "active"
tags:
  - Microsoft Agent Framework
  - AI Agents
  - Multi-Agent Orchestration
  - Semantic Kernel
  - AutoGen
  - Azure AI Foundry
  - Enterprise AI
  - Open Source
client: "Grupo SURA"
---

# Microsoft Agent Framework L150

> A comprehensive overview of the Microsoft Agent Framework -- an open-source, enterprise-ready engine for building, orchestrating, and deploying intelligent AI agents at scale.

## Change Log

| Version | Date       | Author       | Changes          |
|---------|------------|--------------|------------------|
| 1.0.0   | 2026-03-20 | Paula Silva  | Initial version  |

## Table of Contents

- [1. Introduction to AI Agents](#1-introduction-to-ai-agents)
- [2. The Case for Code-First Agents](#2-the-case-for-code-first-agents)
- [3. Current Challenges in Agent Development](#3-current-challenges-in-agent-development)
- [4. Microsoft Agent Framework Overview](#4-microsoft-agent-framework-overview)
- [5. Core Capabilities](#5-core-capabilities)
- [6. Multi-Agent Orchestration Patterns](#6-multi-agent-orchestration-patterns)
- [7. Recommended Architecture](#7-recommended-architecture)
- [8. Getting Started](#8-getting-started)
- [References](#references)

---

## 1. Introduction to AI Agents

### 1.1 What is an Agent?

An agent is composed of:

- **LLM** -- the language model powering reasoning
- **Instructions** -- guidance for the agent's behavior
- **Tools** -- external capabilities the agent can invoke

The agent takes **input**, makes **tool calls**, and produces **output**.

### 1.2 Agent Capabilities

Unlike previous tools, AI Agents can:

- **Reason** -- go beyond transcriptions and slot filling
- **Act** -- chain multiple tool calls to complete tasks
- **Learn** -- recall prior experiences with memory

### 1.3 Before vs. After AI Agents

**Before AI Agents:**

- RPA breaks whenever UI is updated or changed
- Automation cannot self-heal or handle novel cases
- Employees waste time structuring data
- Teams must constantly monitor existing RPA scripts
- Nearly all automation starts with form over data, which is slow and error-prone
- Complex logic is needed to handle unexpected edge cases

**After AI Agents:**

- LLMs update RPAs if the UI updates or changes
- Tool-calling LLMs can self-heal or handle novel cases
- LLMs spend little time structuring data
- Automation becomes more resilient while removing drudgery from work

---

## 2. The Case for Code-First Agents

### 2.1 Why Build Agents in Code?

| Benefit | Description |
|---------|-------------|
| **Full Control and Customization** | Code-first agents can use any model, tool, or data source -- not limited to pre-defined connectors or templates |
| **Local Experimentation** | Run agents on your laptop with preferred IDEs (VS Code, GitHub) with no cloud dependency; debug, test, and integrate into CI/CD pipelines before scaling |
| **Portability** | Move from local to any cloud without rewrites, avoiding vendor lock-in |

---

## 3. Current Challenges in Agent Development

### 3.1 Building and Scaling Custom Agents

| Challenge | Description |
|-----------|-------------|
| Fragmented frameworks | Complex integration of various tools and APIs with different interfaces, data formats, and requirements |
| Research vs. production gap | Cutting-edge multi-agent patterns from research repos are hard to operationalize at scale |
| Slow iteration from local to prod | Local debugging, CI/CD integration, and reproducibility are clunky |
| Limited extensibility in closed systems | Managed services expose only pre-defined integrations; hard to add custom plugins or domain logic |
| Enterprise readiness gaps | Most OSS frameworks lack observability, security, compliance, and governance |

### 3.2 What Organizations Need

| Current Frameworks | What is Needed |
|-------------------|----------------|
| Few guardrails for approvals, observability, or compliance | Built-in observability, security hooks, approvals, and long-running execution |
| Incompatible SDKs with little interoperability | Native support for standardized open protocols like MCP and A2A |
| Simple tool-calling but lack multi-agent communication | Research-proven multi-agent patterns with threads, retries, and workflows |
| Hard to debug locally or integrate into CI/CD | Prototype quickly on your laptop; deploy anywhere without rewrites |

---

## 4. Microsoft Agent Framework Overview

### 4.1 Modern Agent Platform Principles

- **Local-first prototyping** -- develop and test locally before deploying
- **Frictionless transition to production** -- seamless path from dev to prod
- **Open by design** -- open standards and protocols
- **Built-in guardrails** -- enterprise safety controls
- **One-stop integration fabric** -- unified tool ecosystem
- **Interop by design** -- works with other agent systems

### 4.2 Microsoft Agent Building Approaches

| Layer | Approach | Examples |
|-------|----------|----------|
| IaaS | Containers and frameworks, OSS LLMs, bring your own | Full control and customization |
| PaaS | Azure AI Foundry Agent Service | Platform-as-a-service |
| SaaS | Copilot Studio Agents | Ease-of-use and development speed |

### 4.3 Azure AI Foundry AI Agent Ecosystem

- **Foundry Agent Service** -- deploy and manage agents with fully-managed runtime
- **Agent Catalog** -- ready-made agents to kickstart your agent workforce
- **Microsoft Agent Framework** -- client SDKs for enterprise and production agentic systems
- **Foundry Labs** -- open ecosystem, enterprise trust
- **Integrations** -- Logic Apps, Azure Functions, Foundry Models

### 4.4 Converging Popular OSS Frameworks

Microsoft Agent Framework converges two popular OSS frameworks (Semantic Kernel and AutoGen) into a unified platform in **Public Preview**.

Key attributes:
- Pipeline for Research
- Ready for Production
- Open Standards and Interoperability
- Community-Driven and Extensible by Design

Link: [aka.ms/AgentFramework](https://aka.ms/AgentFramework)

---

## 5. Core Capabilities

### 5.1 Unified SDK and Simple Agent Primitives

Agent Framework introduces unified primitives (**AIAgent**, **AgentThread**, **AgentTool**) built on `Microsoft.Extensions.AI`. Developers can create and run agents with minimal code and reuse the same abstractions across OpenAI, Foundry SDK, or any LLM backend.

### 5.2 Local-First, Cloud-Agnostic

Developers can run agents locally, test against their preferred SDK (Azure OpenAI, OpenAI SDK, Foundry SDK), and then move the same code seamlessly to Foundry Agent Service or any cloud containers without rewrites. Supports deployment to Bedrock AgentCore, Vertex AI Agent Engine, and more.

### 5.3 Multi-Agent Orchestration

Inherit advanced orchestration patterns from Microsoft Research's AutoGen combined with Semantic Kernel's durable workflow orchestration. Prototype experimental patterns locally, then scale them confidently in production.

### 5.4 Tools and Extensibility

- Functions, APIs, and MCP servers can all be turned into tools
- Out-of-the-box integrations to common enterprise systems, databases, and SaaS APIs
- Declaratively define agents in YAML and specify which tools require human approval

### 5.5 Memory and Conversation State

The **AgentThread** abstraction retains conversation history across turns and sessions, ensuring agents have relevant context for long-running dialogues.

Agent Framework provides:
- **Short-term memory** -- session-scoped, immediate context
- **Long-term memory** -- persistent data for user preferences, facts, etc., through integrations with vector DBs

### 5.6 Enterprise-Ready Foundations

- Built-in guardrails for enterprise scenarios: user approval flows, hooks for content policy, observability via OpenTelemetry, and support for long-running agent execution
- Integrated directly with Azure identity (Microsoft Entra ID), policy enforcement, and content filters

### 5.7 Agent System Types

**Agent Orchestration (LLM-driven):**
- Creative reasoning and decision-making
- Example: "Propose 2 Instagram marketing campaigns including assets that would leverage the top 2 recent trends in our past quarter US Sales"

**Workflow Orchestration (Business logic-driven):**
- Mix of business processes and agents
- Example: "Execute the Deep Research process to generate a document outline, write and refine sections, and synthesize into final document"

---

## 6. Multi-Agent Orchestration Patterns

### 6.1 Sequential Pattern

Chains AI agents in a predefined, linear order. Each agent processes the output from the previous agent, creating a pipeline of specialized transformations. Best for problems requiring step-by-step processing where each stage builds on the previous.

### 6.2 Concurrent Pattern

Runs multiple AI agents simultaneously on the same task. Each agent provides independent analysis from its unique perspective or specialization. Best for scenarios needing diverse insights or approaches to the same problem.

### 6.3 Group Chat Pattern

Enables multiple agents to solve problems, make decisions, or validate work by participating in a shared conversation thread through discussion. Best for scenarios accomplished through group discussion.

### 6.4 Handoff Pattern

Enables dynamic delegation of tasks between specialized agents. Each agent assesses the task and decides whether to handle it directly or transfer it to a more appropriate agent. Best when the optimal agent is not known upfront.

### 6.5 Magentic Pattern

Designed for open-ended and complex problems without a predetermined plan. The manager agent communicates directly with specialized agents to gather information as it builds and refines the task ledger.

---

## 7. Recommended Architecture

### 7.1 Golden Path Architecture

**Azure AI Foundry Standard Setup:**
- Cosmos DB -- Thread storage
- Key Vault -- Connections
- Azure Storage -- File storage
- Bot Service -- Channels

**AI Tool Resources:**
- Grounding with Bing Search
- Azure AI Search
- Logic Apps
- Azure Functions

**Built-in AI Tools:**
- Azure AI Search File search index
- Microsoft Agent Framework Multi-agent orchestrator
- MCP servers
- A2A Servers
- External APIs (OpenAPI specs)
- SharePoint, Fabric
- File search, Code interpreter
- Observability
- 3P agents

**Containers:** Azure Container Apps, etc.

---

## 8. Getting Started

### 8.1 Resources

| Resource | Link |
|----------|------|
| Get started with Agent Framework | [aka.ms/AgentFramework](https://aka.ms/AgentFramework) |
| Documentation on Microsoft Learn | [aka.ms/AgentFramework/Docs](https://aka.ms/AgentFramework/Docs) |
| AI Show sessions on-demand | [aka.ms/AgentFramework/AIShow](https://aka.ms/AgentFramework/AIShow) |
| Open at Microsoft sessions | [aka.ms/AgentFramework/OpenAtMicrosoft](https://aka.ms/AgentFramework/OpenAtMicrosoft) |
| GA announcement blog | [aka.ms/AgentFramework/PuPr](https://aka.ms/AgentFramework/PuPr) |

### 8.2 Customer Adoption

Customers are already using Microsoft Agent Framework in production scenarios.

---

## References

- Microsoft Agent Framework: [aka.ms/AgentFramework](https://aka.ms/AgentFramework)
- Microsoft Agent Framework Documentation: [aka.ms/AgentFramework/Docs](https://aka.ms/AgentFramework/Docs)
- Source presentation: Microsoft Agent Framework L150 Pitch Deck.PPTX
