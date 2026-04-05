---
title: "BRK149 - Azure AI Foundry Agent Service: Transforming Agentic Workflows"
description: "Microsoft Build session covering Azure AI Foundry Agent Service, agent architecture, multi-agent workflows, enterprise tools, interoperability protocols, and real-world agent demonstrations."
author: "Paula Silva"
date: "2026-03-20"
version: "1.0.0"
status: "active"
tags: ["azure-ai-foundry", "agent-service", "agentic-ai", "multi-agent", "semantic-kernel", "mcp", "a2a", "build-2025"]
source: "../../sources/references/BRK149 - Azure AI Foundry Agent Service Transform agentic workflows.pptx"
artifact_type: "presentation-transcript"
client: "Grupo SURA"
---

# BRK149 - Azure AI Foundry Agent Service: Transforming Agentic Workflows

> Microsoft Build session detailing Azure AI Foundry Agent Service capabilities including agent architecture, knowledge and action tools, multi-agent workflows, interoperability protocols (MCP, A2A), enterprise security features, and the agent catalog.

## Change Log

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0.0 | 2026-03-20 | Paula Silva | Initial structured version from presentation transcript |

## Table of Contents

- [1. Session Overview](#1-session-overview)
- [2. The Evolution of Agentic AI](#2-the-evolution-of-agentic-ai)
- [3. Agents and Automation](#3-agents-and-automation)
- [4. Azure AI Foundry Agent Service](#4-azure-ai-foundry-agent-service)
- [5. Knowledge and Action Tools](#5-knowledge-and-action-tools)
- [6. Enterprise Security and Identity](#6-enterprise-security-and-identity)
- [7. Threads and Runs](#7-threads-and-runs)
- [8. Multi-Agent Workflows](#8-multi-agent-workflows)
- [9. Interoperability and Protocols](#9-interoperability-and-protocols)
- [10. Agent Catalog and Hackathon Winners](#10-agent-catalog-and-hackathon-winners)
- [11. Getting Started](#11-getting-started)
- [References](#references)

## 1. Session Overview

**Presenters:**
- Yina Arenas, VP of Azure AI Foundry
- Mads Bolaris, Principal GPM, Azure AI Foundry Agent Service

**Event:** Microsoft Build

## 2. The Evolution of Agentic AI

### 2.1 Agent Capability Stack

The evolution from simple to complex agentic systems:

1. **Agents** - Core AI agents with instructions and tools
2. **AI Tools** - Extended capabilities through tool integration
3. **AI Services** - Platform-level AI services
4. **Multi-agent** - Multiple agents working together
5. **Triggers** - Event-driven agent activation
6. **Human-in-the-loop** - Human oversight and approval workflows
7. **Interoperability** - Cross-platform agent communication (Azure AI Foundry, Copilot Studio, SAP Joule, Google Vertex)

### 2.2 Why Agents Matter

- Workflows are not new, and there have been numerous solutions for automation
- Previous technology has been far from perfect
- Unlike previous tools, AI Agents can reason, act, and learn
- Agents can automate the previously un-automatable

### 2.3 Getting Started is Simple

Simply start by improving an existing process. Example: Relaying feedback to engineering is often manual, and this typically works -- until it does not.

## 3. Agents and Automation

### 3.1 What is an Agent?

An agent consists of:
- **LLM** - The language model powering reasoning
- **Instructions** - Directives guiding agent behavior
- **Tools** - Capabilities for taking actions

The agent takes input, optionally makes tool calls, and produces output.

### 3.2 Agentic AI ROI with Azure AI Foundry

Building agents with Azure AI Foundry enables organizations to automate processes and realize measurable ROI.

## 4. Azure AI Foundry Agent Service

### 4.1 Overview

**Status:** Generally Available at AI.Azure.com

Key pillars:
- Multi-agent workflows
- Open and interoperable tooling
- Trust and enterprise security

### 4.2 Azure AI Foundry Platform Components

| Component | Purpose |
|-----------|---------|
| Foundry Models | Model selection and deployment |
| Foundry Agent Service | Agent orchestration and hosting |
| Azure AI Search | Data retrieval and RAG |
| Foundry Observability | Monitoring and evaluation |
| Azure AI Services | Task-specific AI capabilities |
| Azure Machine Learning | ML model training and deployment |
| Azure AI Content Safety | Safety and content filtering |
| Security and Governance | Enterprise security controls |

## 5. Knowledge and Action Tools

### 5.1 Knowledge Tools (Generally Available)

| Tool | Status |
|------|--------|
| File search | GA |
| Azure AI Search | GA |
| Grounding with Bing search | GA |

### 5.2 Knowledge Tools (Public Preview)

| Tool | Status |
|------|--------|
| Bing custom search | Public Preview |
| SharePoint | Public Preview |
| Fabric | Public Preview |
| 3P data | Public Preview |
| Databricks | Public Preview |

### 5.3 Action Tools (Generally Available)

| Tool | Status |
|------|--------|
| OpenAPI | GA |
| Azure Functions | GA |
| Code interpreter | GA |

## 6. Enterprise Security and Identity

### 6.1 Entra ID for Agents

Manage AI agent access to data and resources with built-in identity through Microsoft Entra ID.

### 6.2 Agentic Content Filters

Content filters specifically designed for agentic workflows to ensure safe and compliant agent behavior.

## 7. Threads and Runs

### 7.1 Thread Architecture

Threads store conversation history. Currently, agents store threads in a managed, multi-tenant Cosmos DB. Soon, customers will be able to bring their own (BYO) Cosmos DB for enhanced security.

**Key definitions:**
- **Thread:** A conversation session between an agent and a user. Threads store Messages and automatically handle truncation to fit content into a model's context.
- **BYO Cosmos DB:** An enterprise feature that provides secure, single-tenant data control, allowing you to maintain complete control over your customer data.

### 7.2 Example: Travel Planning Thread

- **Run 1:** User asks about hotel booking. Agent uses Tripadvisor API to search the nearest hotel and creates a response message.
- **Run 2:** User asks about daily meal allowance. Agent uses Microsoft SharePoint to query the company travel policy and provides the answer.

## 8. Multi-Agent Workflows

### 8.1 Multi-Agent Capabilities

- **Connected agents:** Give one agent the abilities of another
- **Multi-agent orchestration:** Declaratively orchestrate multiple agents, powered by Semantic Kernel

### 8.2 Example: Customer Support Multi-Agent System

| Agent | Role |
|-------|------|
| Orchestrator | Routes and coordinates |
| Triage agent | Classifies incoming requests |
| FAQ agent | Provides exact answers |
| RAG agent | Uses Bing + SharePoint for knowledge |
| Reply agent | Crafts responses |
| Create issue | Handles escalation |
| Human-in-the-loop | Review and approval |

### 8.3 Agent Observability and Evaluations

Demonstration of agent observability and evaluation capabilities within Azure AI Foundry.

## 9. Interoperability and Protocols

### 9.1 Foundry Agents Interop

**Import external agents:**
- Assistants API
- Responses API*
- A2A*
- Agent protocol (coming soon)
- MCP*
- Activity protocol*

**Expose your agent externally:**
- Assistants API
- Responses API (coming soon)
- A2A
- Agent protocol (coming soon)
- MCP*
- Activity protocol (coming soon)

*Available with Semantic Kernel

### 9.2 MCP (Model Context Protocol)

Public Preview: MCP support for tool and data integration.

### 9.3 A2A (Agent-to-Agent Protocol)

Announcing A2A support for cross-platform agent communication.

### 9.4 Copilot Studio Integration

Announcing integration between Copilot Studio and Azure AI Foundry Agent Service.

### 9.5 M365 Agents SDK

Demonstration of M365 Agents SDK integration, including Twilio connectivity.

### 9.6 Related Sessions

| Topic | Session | Schedule |
|-------|---------|----------|
| MCP | Building agents using Model Context Protocol, open standards and more | Thursday 10:00 AM - 11:00 AM |
| A2A + Multi-agent | Building the digital workforce: Multi-agent apps with Azure AI Foundry | Tuesday 3:00 PM - 4:00 PM |
| Copilot Studio + Foundry | Copilot Studio Agents and Azure AI Foundry: better together | Tuesday 1:30 PM - 2:30 PM |

## 10. Agent Catalog and Hackathon Winners

### 10.1 Agent Catalog

Pre-configured agent templates for rapid development and deployment.

### 10.2 Agents Hack 2025 Winners

| Category | Winner |
|----------|--------|
| C# Winner | Apollo Deep Research Meta Agent |
| Java Winner | HealthIA Personalized Wellness Agent |
| Copilots Winner | Onboard_D, Your personalized AI employee onboarding coach |
| JavaScript/TypeScript Winner | ModelProof: Sentinel AI Chat |
| AI Agent Service Winner | Tarrifed |
| Python Winner | Konveyor AI Powered Knowledge Transfer Agent |
| Best Overall Winner | RiskWise: Supply Chain Risk Analysis System |

More details: https://aka.ms/agentshackwinners

## 11. Getting Started

### 11.1 Call to Action

- Explore Azure AI Foundry: [ai.azure.com](https://ai.azure.com)
- Download the SDK: [aka.ms/aifoundrysdk](https://aka.ms/aifoundrysdk)
- Review documentation: [aka.ms/AzureAI](https://aka.ms/AzureAI)
- Take the Azure AI Learn Course: [aka.ms/learnatbuild](https://aka.ms/learnatbuild)
- Read more about what's new: [aka.ms/Build25/HeroBlog/Foundry](https://aka.ms/Build25/HeroBlog/Foundry)

### 11.2 Developer Community

- Discord: [aka.ms/ai/discord](https://aka.ms/ai/discord)
- GitHub Discussions: [aka.ms/azureaifoundry/forum](https://aka.ms/azureaifoundry/forum)

### 11.3 Source Code

Get the source code: [aka.ms/build-2025-foundry-agents](https://aka.ms/build-2025-foundry-agents)

### 11.4 Related Sessions

| Session Code | Title | Date/Time |
|-------------|-------|-----------|
| BRK155 | Azure AI Foundry: The Agent Factory | May 19 11:45AM |
| BRK148 | Building your digital workforce: Multi-agent apps with Azure AI Foundry | May 20 3:00PM |
| BRK154 | Developer essentials for agents and apps in Azure AI Foundry | May 20 11:45AM |
| BRK152 | Best practices for building agentic apps with Azure AI Foundry | May 20 4:30PM |
| DEM534 | Discover and create specialized agents with Azure AI Foundry Agent Service and tools | May 21 5:40PM |

## References

1. BRK149 Session - Azure AI Foundry Agent Service: Transforming Agentic Workflows (Microsoft Build)
2. Azure AI Foundry Documentation: https://aka.ms/AzureAI
3. Azure AI Foundry SDK: https://aka.ms/aifoundrysdk
4. Agents Hack Winners: https://aka.ms/agentshackwinners
5. Build 2025 Foundry Blog: https://aka.ms/Build25/HeroBlog/Foundry
