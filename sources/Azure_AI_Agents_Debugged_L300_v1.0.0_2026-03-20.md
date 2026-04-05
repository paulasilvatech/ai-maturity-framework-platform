---
title: "Azure AI Agents - Debugged - L300"
description: "Level 300 deep dive into Azure AI Foundry Agent Service covering agent architecture, customer stories, the Agent Factory, golden path architectures, multi-agent orchestration, enterprise readiness, Semantic Kernel, and interoperability protocols."
author: "Paula Silva"
date: "2026-03-20"
version: "1.0.0"
status: "active"
tags: ["azure-ai-foundry", "agent-service", "agentic-ai", "multi-agent", "semantic-kernel", "enterprise-readiness", "l300", "agent-patterns"]
source: "../../sources/references/Azure AI Agents - Debugged - L300.PPTX"
artifact_type: "presentation-transcript"
client: "Grupo SURA"
---

# Azure AI Agents - Debugged - L300

> Level 300 deep dive into Azure AI Foundry Agent Service, covering the evolution from traditional automation to agentic AI, agent architecture and patterns, customer success stories, the Agent Factory framework, multi-agent orchestration with Semantic Kernel, enterprise readiness features, and interoperability protocols.

## Change Log

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0.0 | 2026-03-20 | Paula Silva | Initial structured version from presentation transcript |

## Table of Contents

- [1. Deck Overview and Audience](#1-deck-overview-and-audience)
- [2. The Problem: Business Processes Today](#2-the-problem-business-processes-today)
- [3. Introducing Agentic AI](#3-introducing-agentic-ai)
- [4. Customer Success Stories](#4-customer-success-stories)
- [5. Building Agentic Applications](#5-building-agentic-applications)
- [6. Azure AI Foundry Agent Service](#6-azure-ai-foundry-agent-service)
- [7. The Agent Factory](#7-the-agent-factory)
- [8. Multi-Agent Orchestration](#8-multi-agent-orchestration)
- [9. Open and Interoperable Tools](#9-open-and-interoperable-tools)
- [10. Enterprise Readiness](#10-enterprise-readiness)
- [11. Semantic Kernel](#11-semantic-kernel)
- [References](#references)

## 1. Deck Overview and Audience

| Field | Details |
|-------|---------|
| Speaker | ATU, STU (Specialist or TS), GBB, CSA or Microsoft Spokesperson |
| Audience | AI/App Developers, Cloud Solution Architects, TDMs |
| Title | Azure AI Agents L300 |
| Length and Version | Variable, last updated May 20, 2025 |
| Content Level | Level 300 for external and internal use |
| Deck Contacts | Mads Bolaris, Sunita Kannan, Takuto Higuchi |
| Desired Outcomes | Azure AI Foundry free trial |
| Usage Guide | Agent Service is GA through Azure AI Foundry SDK and UI playground. Content should be leveraged for deep dives into specific areas. Share as PDF to reduce file size. |

### 1.1 Contents Overview

1. Identifying the Problem
2. Introducing Agentic AI
3. Customer Stories
4. Building Agentic Applications
5. Azure Foundry Agent Service
6. The Agent Factory
7. Golden Path Architectures
8. Common Agentic Patterns
9. Agent Use Cases
10. Demos and Videos
11. Get Started Today

## 2. The Problem: Business Processes Today

### 2.1 Before AI Agents - Knowledge Retrieval

Many customers use generative AI for knowledge retrieval (RAG), but most downstream processes remain brittle and require meaningful human involvement.

**Example flow:** Customer contacts support via emails/calls/messages. Customer Support searches internal knowledge base, creates ticket via form, calls Database API or RPA automation, and sends notifications.

### 2.2 Challenges with Traditional Automation

| Challenge | Description |
|-----------|-------------|
| RPA breaks whenever UI is updated or changed | Teams must constantly monitor existing RPA scripts |
| Automation cannot self-heal or handle novel cases | Complex logic is needed to handle unexpected edge cases |
| Employees waste time structuring data | Nearly all automation today starts with form over data which is slow and error prone |

### 2.3 After AI Agents

AI Agents make automation more resilient while removing the drudgery from work:

| Before | After |
|--------|-------|
| RPA breaks when UI changes | LLMs update RPAs if the UI changes |
| Automation cannot self-heal | Tool calling LLMs can self-heal or handle novel cases |
| Employees waste time structuring data | LLMs spend little time structuring data |

When combined with system events, you can fully automate business processes with AI Agents.

### 2.4 Building Agents Has Been Difficult

| Challenge | Description |
|-----------|-------------|
| Tool Integration | Complex integration of various tools and APIs with different interfaces and data formats |
| Interoperability | Ensuring data can be shared and understood across different systems |
| Scalability | Handling increased data volumes and higher user loads without degrading performance |
| Real-time Processing | Ensuring tools can handle real-time requirements without significant latency |
| Maintenance | Labor-intensive updates for compatibility with new versions |
| Flexibility | Modifying or customizing existing tools to meet unique requirements |
| Error Handling | Ensuring graceful error handling despite tool failures or unexpected inputs |
| Security | Implementing robust encryption, access controls, and compliance |

### 2.5 What Organizations Need

| Current Frameworks | What is Needed |
|-------------------|----------------|
| Security and data privacy risks | Secure, responsible AI that protects sensitive information |
| Lack of integrated tools, insecure data grounding | Connected complex workflow automation grounded by enterprise data |
| Ineffective deployment across environments | Tools and APIs that seamlessly integrate across enterprise applications |
| Restrictive pre-defined models | Flexible models for multi-modal data processing |

## 3. Introducing Agentic AI

### 3.1 Agents are Becoming More Capable

Agents range from simple to advanced:

| Level | Description | Capabilities |
|-------|-------------|-------------|
| Chatbots | Answer questions with RAG | Knowledge tools |
| Copilots | Perform actions on-behalf-of a user with human supervision | + Action tools |
| Automated agents | Automatically complete tasks as background jobs | + Triggers |

### 3.2 What is an AI Agent?

An AI agent is a micro-service that:
1. Takes unstructured messages
2. Optionally invokes other APIs
3. Returns messages

Components: LLM + Instructions + Tools = Agent

### 3.3 Agentic Patterns

| Pattern | Description | Example |
|---------|-------------|---------|
| Reasoning (planning) | Agents can deduce the "why" beyond transcriptions and slot filling | Checking logs to determine machine is past due for maintenance |
| Acting (tool calling) | Agents can chain multiple tool calls to complete a request | Populating form fields, submitting forms, assigning technicians |
| Learning (memory) | Agents can recall prior experiences | Saving memory that "Alex is OOF next week" |

### 3.4 Agent in Action Example

A customer support agent with GPT-4o handling appliance issues:
- Instructions: "You are responsible for helping customers with their appliances"
- Tools: Appliance manuals, Check appliance logs, Create workorder, Recall user details
- The agent recalls user details, searches manuals, checks logs, identifies warranty status, and schedules appointments

### 3.5 Thread Architecture

An agent platform not only helps manage agents, but the underlying conversation state. With threads, you can:
- Secure conversation data
- Observe agent behavior
- Fine-tune agent models

### 3.6 Market Opportunity

By 2028, at least 15% of day-to-day work decisions will be made autonomously through agentic AI.

## 4. Customer Success Stories

### 4.1 Fujitsu - Sales Assistant (10,000+ employees)

**Business goal:** Revolutionize internal sales operations by automating repetitive tasks.

**Solution:** Developed Role AI agent using Azure AI Agent Service, incorporating expertise of top sales professionals to prioritize customer leads and craft personalized proposals.

**Impact:** 67% increase in productivity for sales proposal creation.

**Key features:** Azure AI Search, Grounding with Bing Search.

### 4.2 NTT Data - Data Agents (Global)

**Business goal:** Unify data and AI capabilities to drive faster, more intuitive business outcomes.

**Solution:** Data Agents in Microsoft Fabric for conversational data insights, integrated with Azure AI Agent Service for autonomous AI solutions including an AI Sales Coach.

**Impact:** Accelerated AI deployment by transforming static dashboards into real-time insights.

**Key features:** Microsoft Fabric data agent, Semantic Kernel, AutoGen.

### 4.3 NTT Data - Internal IT Ticket Management

Multi-agent system automating internal IT ticketing:
- Support Agent receives and forwards requests
- Ticket Creation Agent creates tickets
- Classification Agent analyzes and classifies by issue type
- Routing Agent routes to appropriate Support Team

### 4.4 Commerzbank - Customer Support Banking Avatar

Banking avatar allowing customers to get answers in natural spoken language, providing information about banking products and enabling digital execution (unblocking credit cards, changing limits).

### 4.5 Gainsight - Multi-Agent Renewal Automation

Multi-agent solution for customer license renewals:
- Orchestration agent initiates the process
- Insight agent assesses renewal likelihood via Dynamics 365
- Strategy agent creates renewal plan
- Supervisor and Communication agent ensure compliance and send renewal emails

### 4.6 ContraForce - AI-Driven Security Automation

AI-powered Agentic Security Delivery Platform (ASDP) automating multi-tenant operations and incident response. MDR agent filters false positives, executes responses, and preserves institutional knowledge. **80% of repetitive triage tasks automated.**

### 4.7 Bristol Myers Squibb - Medical Research

**Business goal:** Enhance productivity for researchers by automating repetitive tasks.

**Solution:** Two AI-powered tools using Azure AI Agent Service:
1. Code-interpreter agent for spreadsheet/CSV analysis, generating visualizations
2. Chatbot for querying documents in SharePoint

**Key features:** Code Interpreter, Grounding with SharePoint, Grounding with Bing Search.

## 5. Building Agentic Applications

### 5.1 Microsoft Agent Building Options

| Tier | Service | Description |
|------|---------|-------------|
| IaaS | GPUs and Containers, OSS LLMs | Bring your own, full control |
| PaaS | Azure AI Foundry Agent Service | Code with managed services |
| SaaS | Copilot Studio Agents | Drag and drop UI building |

### 5.2 Flexibility and Control Comparison

| Feature | GPUs/Containers (IaaS) | Agent Service (PaaS) | Copilot Studio (SaaS) |
|---------|----------------------|---------------------|---------------------|
| Tool calling orchestration | Full control | Choose your AI model | Fully-managed |
| Conversation thread storage | Custom storage | BYO-storage (Cosmos DB) | Fully-managed |
| Pricing | Per token + compute | Per token | Per message |
| Development environment | VS Code + GitHub | VS Code + GitHub + Foundry portal | Copilot Studio |

## 6. Azure AI Foundry Agent Service

### 6.1 Overview

**Status:** Generally Available

Securely customize, orchestrate, and deploy AI agents with ease.

Key pillars:
- Open and Interoperable Tools
- Trust and Enterprise Readiness
- Multi-Agent Orchestration

### 6.2 Platform Components

| Component | Purpose |
|-----------|---------|
| Foundry Models | Model selection and deployment |
| Foundry Agent Service | Agent orchestration and hosting |
| Azure AI Search | Data retrieval and RAG |
| Foundry Observability | Monitoring and evaluation |
| Azure AI Services | Task-specific AI capabilities |
| Azure Machine Learning | ML model training |
| Azure AI Content Safety | Safety and content filtering |

## 7. The Agent Factory

### 7.1 Six Pillars

1. **Models:** Model choice -- do not lock yourself into a single model provider (Azure OpenAI, Models-as-a-Service including Llama, Mistral, Cohere)
2. **Customization:** Use data in your threads to fine-tune and distill models
3. **Knowledge and Tools:** Give agents skills to retrieve data and act (Knowledge, Actions, Connected agents via A2A)
4. **Orchestration:** Automatically invoke tools and store results in your thread
5. **Trust:** Reduce risk by controlling your data and leveraging RAI (BYO-thread storage, BYO-file storage, BYO-search index, BYO-virtual network, OBO authentication, Content filtering)
6. **Observability:** Watch everything your agent does within a thread

### 7.2 Agent Protocols

**Import external agents:** Assistants API, Responses API*, A2A*, Agent protocol (coming soon), MCP*, Activity protocol*

**Expose your agent externally:** Assistants API, Responses API (coming soon), A2A, Agent protocol (coming soon), MCP*, Activity protocol (coming soon)

*Available with Semantic Kernel

### 7.3 Agent Frameworks Integration

Integrate agents into existing apps with:
- Foundry SDK
- Semantic Kernel
- AutoGen

## 8. Multi-Agent Orchestration

### 8.1 Typical Architectures

- Network
- Maker-Checker
- Supervisor
- Custom
- Hand-Off

### 8.2 Connected Agents

Give one agent the abilities of another. Declaratively orchestrate multiple agents together, powered by Semantic Kernel and deployed in Foundry Agent Service.

### 8.3 Multi-Agent as Tools

Allow developers to create modular, task-specific sub-agents that can seamlessly interact with a primary agent. Features include:
- Modular multi-agent workflows without external orchestrators
- Robust tools for defining and managing interactions between main agents and sub-agents
- Fine-grained access controls restricting sub-agent usage based on roles and permissions

### 8.4 Multi-Agent Workflows

Empower developers to build multi-step, cross-agent logic with:
- Explicit transitions, state control, and structured data sharing
- Server-managed persistence (resume after crash, run for minutes/hours/days, track history and retries)
- Rule-based or LLM-assisted transitions for traceable, testable, and governable flows

### 8.5 Microsoft Agent Framework (Coming Soon)

Converging Semantic Kernel and AutoGen into a unified framework.

### 8.6 Better-Together: Semantic Kernel/AutoGen + Agent Service

1. **Build agent apps with the converged runtime:** Use a unified library combining AutoGen agility with Semantic Kernel enterprise-grade runtime
2. **Publish workflows to Foundry Agent Service:** Managed orchestration for anything built with the converged runtime
3. **Integrate with Microsoft services:** Connect agents to Bing, Fabric, SharePoint with built-in tools plus managed tracing, monitoring, and evaluation

## 9. Open and Interoperable Tools

### 9.1 Agent Catalog

Get started quickly with pre-configured instructions, tools, and models. Code samples provide a ready-to-use foundation with integrated tools (file search, code interpreters, Bing grounding).

### 9.2 A2A Protocol

Enable seamless, multi-turn communication between agents across Foundry Agent Service and open-source frameworks. Leverage Semantic Kernel with the A2A wrapper for ecosystem integration without vendor lock-in.

### 9.3 OpenAPI 3.0 Tools

Build standardized custom tools with OpenAPI 3.0 specifications. Enable managed identity authentication (Microsoft Entra ID) for security.

### 9.4 Azure Logic Apps Connectors

1,400 built-in connectors including Microsoft products (Azure App Service, Dynamics 365, Teams, M365 Excel) and non-Microsoft services (MongoDB, Dropbox, Jira, Gmail, Twilio, SAP, Stripe, ServiceNow).

### 9.5 Azure Functions

Implement stateless or stateful code-based actions. Support synchronous, asynchronous, long-running, and event-driven actions.

### 9.6 Code Interpreter

Write and run Python code in a sandboxed execution environment. Handle diverse data formats and generate files with data and visuals.

### 9.7 Llama Stack Integration

Supports the agent protocol for Llama Stack SDK developers with scalable, cloud-hosted, enterprise-grade tools.

### 9.8 Supported Models

Models supporting tool-calling: GPT-4o/4o-mini, GPT-4.1/4.1-mini/4.1-nano, o1, o3-mini, Llama 3.1, Mistral Large, Cohere Command R+. All MaaS models supported for non-tool-calling scenarios.

### 9.9 Bring Your Own Models

Connect to any chat completion model endpoint from external providers (Anthropic, Google, Perplexity). Coming soon.

### 9.10 Fine-Tuned Models

Customize AI models for unique business needs with fine-tuning. Supports fine-tuned gpt-35-turbo (0125) as of Jan 2025.

### 9.11 Knowledge Grounding

| Source | Description |
|--------|-------------|
| Bing Search | Real-time public web data with supporting URLs |
| SharePoint | Enterprise content with OBO authentication |
| Microsoft Fabric | Structured data via AI Skill with OBO authentication |
| Azure AI Search + Blob + Local files | Bring your own search index with built-in ingestion pipeline |
| Licensed data (e.g., Tripadvisor) | Specialized data provider integration |

## 10. Enterprise Readiness

### 10.1 Setup Options

| Scenario | Setup | Description |
|----------|-------|-------------|
| New Customer - Startup | Basic Agent Setup | Easy experimentation, no enterprise features needed |
| Existing Customer - Startup | Basic Agent Setup | Use existing AOAI resource, quick deployment |
| New Customer - Large Enterprise | Standard Setup (public networking) | Enterprise features without network isolation |
| Existing Customer - Large Enterprise | Standard Setup (private networking) | Enterprise features + private networking + existing resources |

### 10.2 Basic vs Standard Comparison

| Feature | Assistants API | Basic Agent Setup | Standard Agent Setup |
|---------|---------------|-------------------|---------------------|
| File Storage | Managed, multi-tenant | Managed, multi-tenant | Customer-owned, single tenant |
| Search Indexes | Managed, multi-tenant | Managed, multi-tenant | Customer-owned, single tenant |
| Thread Storage | Managed, multi-tenant | Managed, multi-tenant | Customer-owned, single tenant |
| VNet Support | N/A | No | Yes |

**Key Takeaway:** The BYO features (storage-files, search, storage-threads) are bundled together -- agents must have all or none.

### 10.3 BYO Virtual Network

- No public egress foundational infrastructure
- Container injection allows the platform network to host APIs and inject a subnet into your network
- Private, non-discoverable resources are accessible with proper credentials and authorization

### 10.4 Monitoring with OpenTelemetry

- OpenTelemetry-compatible metrics for offline and online evaluation
- View local variables and intermediate results in trace decorator
- Options to prevent sensitive or large data logging

### 10.5 Evaluation Metrics for Agents

**Performance and Quality:** Intent Resolution, Tool Call Accuracy, Task Adherence, Response Completeness

**Risk and Safety Metrics** and **Custom Metrics** also available.

### 10.6 Content Filters and XPIA Mitigation

- Prebuilt and custom content filters for harmful content detection
- Prompt shields protect against cross-prompt injection attacks
- Prompts and completions are not used to train Microsoft or 3rd party products without permission

## 11. Semantic Kernel

### 11.1 Overview

Semantic Kernel is lightweight, open-source, production-ready orchestration middleware for adding AI to apps. Available in Python, Java, and .NET.

### 11.2 Integrations

| Category | Services |
|----------|---------|
| AI Services | Azure OpenAI, OpenAI, NVIDIA, Google Gemini, Foundry Catalog, Hugging Face, Deepseek, AWS Bedrock |
| Plugins | OpenAPI, MCP, A2A, Logic Apps |
| Memory Services | Azure AI Search, Azure CosmosDB, Elasticsearch, MongoDB, Pinecone, Qdrant, Redis |
| Local models | Ollama, ONNX, LM Studio, Phi SLM Model Family |
| Filters and telemetry | OpenTelemetry, Azure Monitor, Aspire Dashboard, Azure AI Content Safety |
| Agent Services | Azure AI Agent Service, Bedrock Agents, AutoGen, Crew AI |
| Prompts | YAML, Semantic Kernel format |

### 11.3 Agent Framework Patterns

- **Agent Framework:** LLM-driven orchestration for creative reasoning and decision-making
- **Process Framework:** Workflow-driven orchestration for deterministic and predictable execution patterns

### 11.4 Agent Framework Benefits

- Modular Components
- Collaboration
- Human-Agent Collaboration
- Process Orchestration

## References

1. Azure AI Agents L300 Pitch Deck (Microsoft Internal, Level 300)
2. Azure AI Foundry Agent Service Documentation
3. Semantic Kernel Documentation: https://github.com/microsoft/semantic-kernel
4. AutoGen Documentation: https://github.com/microsoft/autogen
5. Azure AI Foundry: https://ai.azure.com
