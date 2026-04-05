---
title: "Azure SRE Agent LevelUp"
description: "Overview of Azure SRE Agent capabilities for AI-powered incident management, root cause analysis, resource optimization, and production app monitoring on Azure."
author: "Paula Silva"
date: "2026-03-20"
version: "1.0.0"
status: "active"
tags:
  - Azure SRE Agent
  - Incident Management
  - Root Cause Analysis
  - Agentic DevOps
  - Site Reliability Engineering
  - Azure Monitor
  - GitHub
  - Production Operations
client: "Grupo SURA"
---

# Azure SRE Agent LevelUp

> An overview of Azure SRE Agent -- an AI-powered operator that continuously monitors, diagnoses, and optimizes production applications in Azure, automating incident management and resource optimization.

## Change Log

| Version | Date       | Author       | Changes          |
|---------|------------|--------------|------------------|
| 1.0.0   | 2026-03-20 | Paula Silva  | Initial version  |

## Table of Contents

- [1. Market Context](#1-market-context)
- [2. AI Agents at Microsoft](#2-ai-agents-at-microsoft)
- [3. What is Azure SRE Agent](#3-what-is-azure-sre-agent)
- [4. Core Capabilities](#4-core-capabilities)
- [5. Security and Governance](#5-security-and-governance)
- [6. Pricing](#6-pricing)
- [7. Roadmap](#7-roadmap)
- [8. SRE Agent vs Azure Copilot Observability Agent](#8-sre-agent-vs-azure-copilot-observability-agent)
- [References](#references)

---

## 1. Market Context

### 1.1 DevOps and SRE Challenges

Sources: Market Guide for Site Reliability Engineering Tooling (Gartner, December 2024), AI Agents Market (MarketsandMarkets, April 2025), Occupational Outlook Handbook (US Bureau of Labor Statistics, April 2025).

### 1.2 AI Agents Driving Productivity

Sources: The Economic Potential of Generative AI (McKinsey, January 2024), IT Automation Trends and related CFO surveys (Gartner, February 2024).

### 1.3 Impact Metrics

The Azure SRE Agent supports 221 3P agents across 183 customer subscriptions and 319 1P agents across 216 internal subscriptions. Over five months, it has mitigated 7,000+ incidents, enriched 18,500, and saved 10,500 engineering hours for 1P teams using Microsoft IcM.

---

## 2. AI Agents at Microsoft

### 2.1 Agent Spectrum

| Layer | Type | Examples |
|-------|------|----------|
| IaaS | Build your own Agent | BYO Azure Hosting Service, BYO Agent Framework, BYO LLM |
| PaaS | Microsoft Agent Platforms | Azure AI Foundry Agent Service, Microsoft Copilot Studio |
| SaaS | Purpose-Built Agents | GitHub Copilot coding agent, Azure SRE agent |

### 2.2 Agentic DevOps

AI-powered agents operating as a member of your dev team to automate, optimize, and accelerate every stage of the software development lifecycle:

- **Azure SRE Agent** -- AI-powered operator, continuously monitoring and optimizing apps in production
- **GitHub Copilot SWE Agent** ("Padawan") -- AI-powered peer programmer, automating routine tasks across the software lifecycle

---

## 3. What is Azure SRE Agent

### 3.1 What it is NOT

- YACB -- Yet Another Chat Bot
- A way to learn more about Azure
- A static tool that can do a finite set of tasks
- A replacement for your Ops/SRE team
- Magic that automatically makes your Ops disappear just by turning it on

### 3.2 What it IS

Built to help devs and SREs manage and improve uptime for production apps in Azure:

- Inbuilt knowledge of Azure Services/Resources and typical customer issues
- Ability to diagnose apps and perform root cause analysis
- Inbuilt data connectors to collect any information needed
- Telemetry, logs, traces, etc. from Azure Monitor (more data sources coming soon)
- Source code, IaC templates, deployments, pipelines etc. from GitHub / Azure DevOps
- Integrations with Incident Management systems to automate runbooks/TSGs
- Fine-grained access control -- human in the loop or autonomous actions
- Scheduled triggers to proactively audit resources for health and best practices

---

## 4. Core Capabilities

### 4.1 Access

- Create and access agent via Azure Portal
- MS Learn: [learn.microsoft.com/en-us/azure/sre-agent/usage](https://learn.microsoft.com/en-us/azure/sre-agent/usage)
- On Roadmap: Push notifications via communication tools

### 4.2 Understand and Diagnose Azure Resources

- Supports AZ CLI, Kubectl
- Supports instructions and tools to diagnose and mitigate for ACA, Function apps, AKS, APIM, and PostgreSQL
- On Roadmap: VM, VNET, Redis, Cosmos DB, SQL
- Starter prompts: [learn.microsoft.com/en-us/azure/sre-agent/prompts](https://learn.microsoft.com/en-us/azure/sre-agent/prompts)

### 4.3 Root Cause Analysis

Data sources:
- Azure Monitor metrics
- Dependency mapping from knowledge graph
- Azure Activity logs
- Exceptions from App Insights and Log Analytics workspace
- Memory dump analysis for .NET apps
- Kubernetes pod logs for AKS apps
- Source code connected (GitHub, ADO)

On Roadmap: Datadog, Dynatrace, and Splunk

### 4.4 Mitigate Incidents

Agent can perform actions on Azure resources with user approval:
- Yes/No to the action
- Authorize the agent to use "user credentials" temporarily

### 4.5 Automate Incident Management

- Azure Monitor alerts connected by default
- Default incident handler with filters
- Generate incident summary reports
- Create dev tickets with incident analysis and recommendations
- Hand off to Coding Agent to submit PR

### 4.6 Incident Management Extensibility

- Generate runbook for incidents using past incidents
- Add custom instructions
- On Roadmap:
  - Bring your own knowledge (runbooks, TSG guides)
  - Bring your own agents (prompts and tools)
  - Bring your own tools (API, MCP)
  - Incident analysis and stack trace observability

---

## 5. Security and Governance

### 5.1 Security Model

- Users get RBAC to the Agent
- Agent has Managed Identity
- Configure Agent's Identity with "least privileges"
- Agent's Identity is used to perform actions on Azure resources (read or write)
- MS Learn: [learn.microsoft.com/en-us/azure/sre-agent/security-context](https://learn.microsoft.com/en-us/azure/sre-agent/security-context)

On Roadmap: Access Azure resources inside VNET

---

## 6. Pricing

### 6.1 Azure Agentic Units

- Pricing Page: [aka.ms/sreagent/pricing](https://aka.ms/sreagent/pricing)
- Pricing Calculator: [aka.ms/sreagent/pricing/calc](https://aka.ms/sreagent/pricing/calc)
- Pricing Blog: [aka.ms/sreagent/pricing/blog](https://aka.ms/sreagent/pricing/blog)

---

## 7. Roadmap

### 7.1 Near-Term Roadmap Items

- More Azure services with inbuilt runbooks: VM, VNET, Redis, Cosmos DB, SQL
- More 3P data sources: Datadog, Dynatrace, and Splunk
- Agent can access Azure resources inside VNET
- Agent/Incident Management Extensibility:
  - Bring your own knowledge (runbooks, TSG guides)
  - Bring your own agents (prompts and tools)
  - Bring your own tools (API, MCP)
  - Incident analysis and stack trace observability

---

## 8. SRE Agent vs Azure Copilot Observability Agent

### 8.1 Feature Comparison

| Key Scenario | SRE Agent | Obs. Agent in Copilot |
|-------------|-----------|----------------------|
| Chat with agent / best practices recommendations | Yes | Yes |
| RCA / Detection troubleshooting | Yes | Yes |
| Recommendations / guidance for mitigation | Yes | Yes |
| Automated incident mitigation | Yes | No |
| Import Custom Runbooks and TSGs | Yes | No |
| Create Custom Incident Handlers / sub-agents | Yes | No |
| Scheduled / time-based triggers for automated tasks | Yes | No |
| Centrally managed / controlled through Foundry | Yes | No |
| Special setup for 1P (IcM / Geneva / Kusto access) | Yes | No |
| Arc-enabled resources (servers, edge, K8) | Yes | No |
| Integration with GitHub for Code Analysis and Issue Creation | Yes | No |
| 3P ticketing tools integration (PagerDuty, ServiceNow) | Yes | No |
| 3P observability tools integration (Dynatrace, DataDog, etc.) | Yes | No |
| 3P Agents integration (Neubird AI agent, Logic App agents, etc.) | Yes | No |

Grounding data for agent: Observability data from Azure Monitor.

---

## References

- Azure SRE Agent Usage: [learn.microsoft.com/en-us/azure/sre-agent/usage](https://learn.microsoft.com/en-us/azure/sre-agent/usage)
- SRE Agent Security Context: [learn.microsoft.com/en-us/azure/sre-agent/security-context](https://learn.microsoft.com/en-us/azure/sre-agent/security-context)
- SRE Agent Starter Prompts: [learn.microsoft.com/en-us/azure/sre-agent/prompts](https://learn.microsoft.com/en-us/azure/sre-agent/prompts)
- SRE Agent Pricing: [aka.ms/sreagent/pricing](https://aka.ms/sreagent/pricing)
- GitHub Issues: [github.com/microsoft/sre-agent](https://github.com/microsoft/sre-agent)
- Source presentation: SREAgent-LevelUp.pptx
