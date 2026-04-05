---
title: ".NET Overview"
description: "Comprehensive overview of the .NET platform covering AI and cloud readiness, agentic apps, developer productivity, performance improvements, .NET Aspire, client app development with MAUI, ASP.NET Core web development, and Agentic DevOps capabilities."
author: "Paula Silva"
date: "2026-03-20"
version: "1.0.0"
status: "active"
tags:
  - .NET
  - AI Development
  - Agentic DevOps
  - .NET Aspire
  - .NET MAUI
  - ASP.NET Core
  - GitHub Copilot
  - Performance
  - Azure AI Foundry
  - MCP
client: "Grupo SURA"
---

# .NET Overview

> A comprehensive overview of the .NET platform -- always performant, intelligently productive, AI and cloud ready, and modern and secure -- covering agentic apps, developer tooling, performance gains, Aspire, MAUI, ASP.NET Core, and Agentic DevOps.

## Change Log

| Version | Date       | Author       | Changes          |
|---------|------------|--------------|------------------|
| 1.0.0   | 2026-03-20 | Paula Silva  | Initial version  |

## Table of Contents

- [1. .NET Platform Overview](#1-net-platform-overview)
- [2. Agentic AI and .NET](#2-agentic-ai-and-net)
- [3. .NET AI Libraries and MCP](#3-net-ai-libraries-and-mcp)
- [4. Agentic DevOps](#4-agentic-devops)
- [5. .NET Aspire](#5-net-aspire)
- [6. Performance](#6-performance)
- [7. Client App Development with .NET MAUI](#7-client-app-development-with-net-maui)
- [8. AI and UX Transformation](#8-ai-and-ux-transformation)
- [9. Web Development with ASP.NET Core](#9-web-development-with-aspnet-core)
- [References](#references)

---

## 1. .NET Platform Overview

### 1.1 Core Pillars

- **Always Performant** -- continuously faster with each release
- **Intelligently Productive** -- AI-powered development experience
- **AI and Cloud Ready** -- first-class support for AI workloads
- **Modern and Secure** -- up-to-date security practices

### 1.2 Community and Adoption

| Metric | Value |
|--------|-------|
| Monthly active users | 6.5+ Million |
| Community contributors | 60,000+ |
| GitHub programming language ranking | Top 5 |
| Highest velocity OSS project | Top 3 (CNCF) |
| Most Admired Developer Framework | #1 in 2024 (Stack Overflow) |

### 1.3 .NET Powers Microsoft at Scale

.NET powers core services across Microsoft 365, Xbox Live, and many other Microsoft services at scale.

---

## 2. Agentic AI and .NET

### 2.1 The Opportunity for Agentic AI

- 50% of companies using generative AI will launch agentic AI pilots or POC by 2027 (Deloitte Insights)
- By 2028, at least 15% of day-to-day work decisions will be made autonomously through agentic AI, up from 0% in 2024 (Gartner)

### 2.2 What Are Agents?

AI designed to perform a task. Tasks vary in complexity:

| Level | Type | Description |
|-------|------|-------------|
| Simple | Generation | Generate summaries, images, audio, and more with an AI model and inputs |
| Medium | Retrieval | Retrieve information from grounding data, reason, summarize, and answer user questions |
| Advanced | Action | Take actions to automate workflows and replace repetitive tasks |

### 2.3 .NET Agentic App Characteristics

- **Data-centric** -- built around data flows
- **Composable and modular** -- plug-and-play components
- **AI-first design** -- AI is a core design principle
- **Resilient and scalable** -- production-grade reliability

### 2.4 Generative AI Applications Built on .NET

Microsoft Copilots are powered by .NET, demonstrating enterprise-scale AI app development.

---

## 3. .NET AI Libraries and MCP

### 3.1 Microsoft.Extensions.AI

Streamline AI integration with unified APIs:

- **Common AI Abstractions** -- standard interfaces for AI services
- **Standard Middleware** -- consistent middleware pipeline
- **Interoperability and Extensibility** -- works with any AI provider

### 3.2 MCP C# SDK

Microsoft is building an official MCP SDK for C#/.NET:

- Repository: [github.com/modelcontextprotocol/csharp-sdk](https://github.com/modelcontextprotocol/csharp-sdk)
- Seeded from open source package mcpdotnet
- Goal: faithfully implement the MCP spec (still evolving)
- Used by many Microsoft products adding support for MCP servers

### 3.3 Azure AI Foundry Integration

Azure AI Foundry provides security, identity, and management with:

- Foundry Models
- Foundry Agents
- Azure AI Search
- Foundry Observability
- Azure AI Services
- Azure Machine Learning
- Azure AI Content Safety

---

## 4. Agentic DevOps

### 4.1 Evolution of DevOps

| Era | Definition |
|-----|-----------|
| **DevOps** | Union of people, process, and technology to enable continuous delivery of value to end users |
| **DevSecOps** | DevOps with security as a shared responsibility |
| **Agentic DevOps** | AI-powered agents operating as a member of your dev team to automate, optimize, and accelerate every stage of the software development lifecycle |

### 4.2 Agentic DevOps Agents

| Agent | Description |
|-------|-------------|
| **GitHub Copilot agent mode** | Supercharge AI-assisted coding directly in Visual Studio |
| **GitHub Copilot coding (SWE) agent** | Assign issues to Copilot and get back pull requests, automatically validated with tests and linters |
| **GitHub Copilot app modernization** | Modernize .NET apps faster with AI agents; upgrade versions, perform code assessment and remediation |
| **Azure SRE agent** | AI-powered incident management and resource optimization in production |

### 4.3 Copilot Features

- **Copilot Vision** -- illustrate context with images instead of text in Visual Studio
- **Next Edit Suggestions** -- predicts the next set of edits based on ones you have made

### 4.4 AI-Native Software Delivery Capability Model

| Dimension | Level 0 | Level 1 | Level 2 | Level 3 | Level 4 |
|-----------|---------|---------|---------|---------|---------|
| Developer Productivity | No AI | Task-specific AI | AI as assistant | AI as trusted copilot | AI as strategic advisor |
| DevOps Lifecycle | Manual | Prompts as code | Production experimentation | Security and safety | Enterprise scale |
| Application Platform | Traditional | Chatbot | Chatbot with RAG | Agent | Multi-Agent |

---

## 5. .NET Aspire

### 5.1 Accelerating App Development

.NET Aspire brings together the developer experience for the AI age:

- **Code-first control** -- defined in code, not YAML
- **Automatic service discovery** -- seamless service connections
- **Telemetry-by-default** -- built-in observability
- **Just clone + run** -- frictionless onboarding
- **Modular and extensible** -- endlessly configurable for complex stacks
- **Flexible deployments** -- from local to cloud without code changes

### 5.2 Aspire with Copilot

AI-assisted experience directly in the Aspire developer dashboard.

### 5.3 Real-World Impact

Quotes from teams using Aspire:
- "We onboarded our intern in an afternoon instead of a couple of weeks"
- "We were able to test our telemetry flow locally without waiting weeks for our full deployment"
- "We don't have to have a bicep expert to deploy our apps"

### 5.4 Microsoft Copilot Built with .NET and Aspire

"By leveraging .NET Aspire for our development process we achieved remarkable results. The new backend is 3 times faster and significantly more efficient. Thanks to .NET we achieved over five 9's reliability, crucial for a service as widely used as Copilot." -- Architect, Microsoft Copilot

---

## 6. Performance

### 6.1 Continuous Improvement

.NET delivers the most performant release yet with 1000+ performance-related PRs across: Bounds Check, PGO, ARM64, Vectorization, GC, Reflection, Loops, Span, JIT, Native AOT, Write Barriers, Object Stack Allocation, Inlining, Threading, Numerics, ARM SVE, Compression, Cryptography, Networking, JSON, Diagnostics, and LINQ.

### 6.2 Microsoft Internal Performance Gains

| Team/Product | Results |
|-------------|---------|
| Office Product Group | Reduced 2000 cores (20%), $$$M/year cost savings |
| Microsoft Sentinel | CPU improvements 20-30%, memory improvements 25-35% |
| Azure Storage | CPU improvements 30-35% |
| Office Config Service "ICE" | 55% CPU reduction, 62% reduction in request process time, 46% reduction in compute |
| Kusto | 27% reduction in startup time for virtual clusters |
| Office Collaboration Service | Excel session density improved by 20% |
| Azure Event Grid | Reduced E2E latency from hundreds of ms to low tens, 25% less CPU |
| NuGet Restore | From ~17 minutes to under 2 minutes, saving 3,000 build machine hours per day |
| PowerPoint team | Inner loop startup from ~5 minutes to ~5 seconds; CI build from ~3.5 hours to 49 minutes |

---

## 7. Client App Development with .NET MAUI

### 7.1 .NET MAUI Overview

Single project system, single codebase for cross-platform native app development.

### 7.2 Investment Areas

- **Quality** -- crushing bugs and improving developer quality of life
- **Performance** -- experimenting with CoreCLR and Native AOT for Android
- **Modern** -- latest from Xcode 17 and Android API 36, .NET and Aspire
- **Simple** -- simplifying XAML, making it easier to write; easier getting started in VS Code

### 7.3 Community Momentum

| Metric | Value |
|--------|-------|
| Issues resolved since .NET 9 GA | 1.5k |
| PRs merged since .NET 9 GA | 1.2k |
| YoY developer growth | +17% |
| PRs created last 4 months YoY | 4.7x |
| Issues created last 4 months YoY | -26% |

### 7.4 Syncfusion Collaboration

24 free, open-source controls available for .NET MAUI. 500+ community PRs merged, 300+ from Syncfusion since .NET 9 release.

---

## 8. AI and UX Transformation

### 8.1 The AI UI Paradigm Shift

"AI is introducing the third user-interface paradigm in computing history, shifting to a new interaction mechanism where users tell the computer what they want, not how to do it -- thus reversing the locus of control." -- Jakob Nielsen

### 8.2 From Today's App to Tomorrow's App

The evolution moves from traditional UI-driven apps to AI-infused applications where AI transforms the user experience.

---

## 9. Web Development with ASP.NET Core

### 9.1 ASP.NET Core Platform

Full stack web platform for .NET -- trusted by millions of developers, powering the world's largest services, with industry-leading performance and serving as the foundation of modern cloud and AI-powered apps.

### 9.2 .NET 10 Focus Areas

- Easier to create secure apps
- App observability and diagnostics
- Address top pain points
- Targeted performance improvements

---

## References

- .NET download: [dot.net/download](https://dot.net/download)
- .NET AI resources: [dot.net/ai](https://dot.net/ai)
- MCP C# SDK: [github.com/modelcontextprotocol/csharp-sdk](https://github.com/modelcontextprotocol/csharp-sdk)
- .NET performance blog: [devblogs.microsoft.com/dotnet/performance-improvements-in-net-9/](https://devblogs.microsoft.com/dotnet/performance-improvements-in-net-9/)
- Stack Overflow Survey 2024: [survey.stackoverflow.co/2024/](https://survey.stackoverflow.co/2024/)
- Source presentation: NET Overview.PPTX
