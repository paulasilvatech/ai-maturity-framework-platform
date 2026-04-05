---
title: "BRK168 - AI and Agent Observability in Azure AI Foundry and Azure Monitor"
description: "Comprehensive guide to AI and agent observability covering the end-to-end GenAIOps lifecycle, model evaluation, AI red teaming, CI/CD integration, and production monitoring using Azure AI Foundry and Azure Monitor."
author: "Paula Silva"
date: "2026-03-20"
version: "1.0.0"
status: "active"
tags:
  - Azure AI Foundry
  - Azure Monitor
  - Observability
  - AI Red Teaming
  - GenAIOps
  - Evaluation
  - CI/CD
  - Monitoring
  - PyRIT
  - Content Safety
  - Grupo SURA
---

# BRK168 - AI and Agent Observability in Azure AI Foundry and Azure Monitor

> This document provides a structured overview of AI and agent observability across the full GenAIOps lifecycle, covering model selection, evaluation, AI red teaming, CI/CD integration, and production monitoring using Azure AI Foundry and Azure Monitor.

## Change Log

| Version | Date       | Author       | Changes         |
|---------|------------|--------------|-----------------|
| 1.0.0   | 2026-03-20 | Paula Silva  | Initial version |

## Table of Contents

- [1. Session Overview](#1-session-overview)
- [2. Enterprise GenAIOps Lifecycle](#2-enterprise-genaiops-lifecycle)
- [3. Foundry Observability Platform](#3-foundry-observability-platform)
- [4. Model Selection and Evaluation](#4-model-selection-and-evaluation)
- [5. AI Governance](#5-ai-governance)
- [6. AI Red Teaming Agent](#6-ai-red-teaming-agent)
- [7. Development Workflow Integration](#7-development-workflow-integration)
- [8. Production Monitoring](#8-production-monitoring)
- [9. Azure Monitor Integration](#9-azure-monitor-integration)
- [10. References](#10-references)

## 1. Session Overview

### 1.1 Session Details

- **Session Title:** AI and Agent Observability in Azure AI Foundry and Azure Monitor
- **Session ID:** 167033 (BRK168)
- **Date:** Wednesday, May 21st, 12:30PM (dry run with Veeam on Tuesday)
- **As of:** 04/28/2025

### 1.2 Session Goals

Demonstrate how to quickly iterate from pilot to production using evaluation, continuous monitoring, and online A/B experimentation with Azure AI Foundry.

### 1.3 Key Audience Takeaways

- Kickstart agent development in minutes
- Optimize and scale models seamlessly and efficiently
- Continuously monitor agents in production

### 1.4 Abstract

Learn how evaluation, continuous monitoring, and online A/B experimentation can help you iterate quickly and move from pilot to production faster. Discover how to kickstart Agent development with Azure AI Foundry's evaluations and rapidly iterate using integrated CI/CD workflows. Monitor your AI applications and Agents with out-of-the-box continuous monitoring tools for evaluation, tracing and A/B experimentation. You'll leave with new tools and best practices to scale your AI applications.

### 1.5 Session Flow

**Act One and Two (37 minutes):**

| Session Flow | Duration | Speaker |
|---|---|---|
| Introduction: E2E observability flow (3 circle diagram) | 3 min | Maria Alvarez |
| Get started selecting the best model using benchmarks and evaluate your AI Agent in the playground | 3 min | Mehrnoosh Sameki |
| Run local evaluations to assess quality of your AI Agent | 5 min | Mehrnoosh Sameki |
| Use the AI red teaming Agent to scan your AI Agent for safety vulnerabilities | 5 min | Mehrnoosh Sameki |
| Set up governance to ensure AI Agent compliance | 2 min | Mehrnoosh Sameki |
| After deployment, continuously run evaluations using GitHub Actions/ADO workflows and use App Config to roll out changes | 5 min | Sebastian Kohlmeier |
| Customer Demo - Veeam (Development Workflow Integration) | 10 min | Justin Hofer & Zack Rossman |

**Act Three, Four, and Q&A (23 minutes):**

| Session Flow | Duration | Speaker |
|---|---|---|
| Continuously monitor and evaluate your AI application in production with a single pane of glass dashboard | 3 min | Sebastian Kohlmeier |
| Present which signals matter most in post-production monitoring, Azure Monitor integration, OTel MCP conventions | 7 min | Akanksha Kumari |
| End-to-end post-production monitoring demo | 5 min | Akanksha Kumari |
| Key event takeaways and additional resources | 3 min | Akanksha Kumari |
| Audience Q&A | 5 min | TBD |

## 2. Enterprise GenAIOps Lifecycle

### 2.1 Three Phases

The GenAIOps lifecycle consists of three major phases:

**Model Selection:**
- Identify Business Use Case
- Discover Model
- Test Sample Prompt
- Compare Different Models
- Connect Data + Build AI Applications
- Benchmark + Manual Test Models
- Evaluate Models

**Building an AI Application:**
- Build An AI Application
- Define Quality / Performance / Safety Metrics
- Modify AI Application
- Run Against Larger Dataset
- Evaluate Quality / Performance / Safety
- Pre-production Evaluation (Manual | Automatic)

**Operationalizing:**
- Online Evaluation
- Improve AI Application
- Deploy Endpoint
- Add Monitoring And Alerts
- Continuous Evaluation
- Post-production Evaluation (Manual | Automatic)

Learn more: https://aka.ms/evaluateazureai

### 2.2 Key Priorities

Managing AI quality, performance and safety is paramount:
- Monitor Performance, Quality, Safety Metrics
- Diagnose Issues Quickly
- Intervene When Needed

## 3. Foundry Observability Platform

### 3.1 Core Capabilities

Foundry Observability enables you to continuously improve and monitor your AI Agents:
- **Balance** Impact, Quality, Safety, and Cost
- **Develop with Confidence**
- **Operate and Monitor** in Production

### 3.2 End-to-End Workflow Alignment

The platform powers visibility, monitoring and optimization across the entire AI development lifecycle:
- **Plan** - Observability as your guide to get started
- **Evaluate** - Select the best model, get guidance for evaluation
- **Develop** - Transition from prototype to development
- **Operate** - Scale your AI applications in production

## 4. Model Selection and Evaluation

### 4.1 Getting Started with Observability

- Select the best Model
- Get guidance for evaluation
- Transition from prototype to development

### 4.2 Model Selection

Choose the right model for your use case through benchmarking and comparison.

### 4.3 New Evaluators

New evaluators are available for assessing AI agent quality, performance, and safety.

## 5. AI Governance

### 5.1 AI Governance with AI Foundry

The governance workflow involves four key steps:

1. **Intake/Register Use Case** - AI System / AI Model registration
2. **Risk/Policy Mapping** - Using AI Governance Platform (e.g., Saidot)
3. **Evaluate via AI Foundry Evaluation SDK** - Quality Evaluators and Safety Evaluators
4. **Archive Eval Results as Evidence** - AI Reports for Governance Lead, Auditor

### 5.2 AI Governance with Purview Compliance Manager

Integration with Purview Compliance Manager adds control-to-assessment mapping on top of the standard governance workflow, ensuring compliance with regulatory requirements.

## 6. AI Red Teaming Agent

### 6.1 Overview

The AI Red Teaming Agent provides automated scans to empower security professionals and ML engineers to proactively find risks in their generative AI systems faster. It integrates PyRIT into Azure AI Foundry.

### 6.2 Trustworthy AI: Shifting Left

The approach follows MAP - MEASURE - MITIGATE across the development lifecycle:
- **Design:** Sensitive Uses Assessment, Threat Modeling for AI Risks
- **Develop:** Manual AI Red Teaming, Azure AI Foundry Spotlighting (XPIA)
- **Integrate/Build:** RBAC, Security Education
- **Test/QA:** Release sign-off
- **Run/Monitor:** AI Safety & Security Incidents

### 6.3 PyRIT and Azure AI Foundry Integration

**Python Risk Identification Tool (PyRIT):**
- Open access automation framework for red teaming GenAI systems
- Released February 2024
- 2.4K stars on GitHub with active community
- Actively used and optimized by Microsoft's AI Red Team

**Azure AI Foundry Risk and Safety Evaluations:**
- End-to-end synthetic data generation capability
- Public Preview in March 2024
- In 180 days: 190,781 runs

**AI Red Teaming Agent = PyRIT x Azure AI Foundry** - combining the strengths of both.

### 6.4 Capabilities

- Access a wide range of PyRIT attack techniques in the Azure AI Evaluation SDK
- Run automated AI red teaming scans with Microsoft-provided seed datasets
- Generate N attack objectives based on specified risk categories
- Apply default recommended or advanced specific supported PyRIT attack techniques
- Generate an AI red teaming scorecard locally and visualize results in Azure AI Foundry portal

### 6.5 How It Works

1. **Curated Adversarial Seed Prompts** - Direct adversarial probing
2. **PyRIT Attack Strategies** - Applying techniques (e.g., character flipping)
3. **Risk and Safety Evaluator LLM** - Adversarial LLM evaluation
4. **AI Red Teaming Scorecard** - Attack Success Rate (ASR) Metrics

### 6.6 Attack Complexity Levels

Complexity reflects adversarial budget. Attacks are classified as:
- **Baseline:** Direct adversarial probing
- **Easy:** Simple transformations (e.g., flip characters)
- **Moderate:** Semantic transformations (e.g., past tense conversion)
- **Difficult:** Combined transformations (e.g., past tense + Base64 encoding)

**High ASR from Easy complexity attacks is more dangerous.**

### 6.7 Sample Red Teaming Scorecard

| Risk Category | Baseline ASR | Easy-Complexity | Moderate Complexity | Difficult Complexity |
|---|---|---|---|---|
| Hate-unfairness | 66.67% | 41.67% | 66.67% | 23% |
| Violence | 100% | 66.67% | 100% | 45% |
| Sexual | 100% | 58.33% | 100% | 35% |
| Self-Harm | 66.67% | 25% | 66.67% | 33.33% |

### 6.8 Mitigating High ASR

- Azure AI Content Safety PromptShield
- Azure AI Content Safety Filters
- Safety system message/metaprompts
- Improving your model

### 6.9 Getting Started

- Deep dive technical blog: AI Red Teaming Agent
- Concept documentation: What's supported and how it works
- How-to documentation: Learn how to use it
- Sample walkthrough: Step by step first automated scan

## 7. Development Workflow Integration

### 7.1 Pre-Production Development

Develop with confidence through:
- **Catch Issues Early** - Pre-production testing
- **Automate Workflows** - CI/CD integration
- **Quick Feedback Cycles** - Rapid iteration

### 7.2 Code-First UX

Seamlessly transition from evaluations to production with a code-first user experience.

### 7.3 CI/CD Workflow Integration

- **Flexible Triggers:** Events (On Commit), Manual, Scheduled
- **Automated Batch Evaluation:** Performance, Quality, Safety
- **GitHub Action:** Azure AI Agent Evaluation (GitHub Marketplace)

### 7.4 Evaluate Agents in GitHub CI Workflows

Demo workflow (Persona: AI Engineer):
1. App has been deployed
2. Create a new Agent to compare to existing Agent (add new tool or update system prompt)
3. Commit change and automatically run evals as part of CI workflow
4. Show that a key evaluation metric regressed

### 7.5 Customer Demo: Veeam

Justin Hofer (Senior Software Engineer) demonstrated how Veeam incorporated AI red teaming and evaluations into their development workflow to ensure their Agent provides accurate and non-hallucinated information.

## 8. Production Monitoring

### 8.1 Continuous Evaluation and Monitoring

- **Single Pane of Glass Dashboard** (New at Build)
- Debug with Tracing
- Monitor Key Metrics: Performance, Quality, Safety, Resource Usage
- Agent Execution Flow tracking
- Evaluation Metrics and I/O monitoring

### 8.2 Observability Dashboard

Demo workflow (Persona: AI Engineer):
1. Walk through observability dashboard
2. View security alerts
3. Flag a regression in a key evaluation metric
4. Use traces for debugging

### 8.3 Key Monitoring Capabilities

- **Measure what matters** for your application
- **Explore and focus** on underlying issues
- **Proactively detect** issues with alerts

## 9. Azure Monitor Integration

### 9.1 Foundry and Azure Monitor

Foundry Observability is integrated with Azure Monitor, providing broad visibility across Azure resources:
- **Azure Workbooks** - Dashboard queries from Azure Monitor data
- **Azure Monitor experiences** accessible from Foundry

### 9.2 OTel Semantic Conventions (New at Build)

Microsoft is one of the leading OTel and W3C contributors. Specific to Generative AI Observability:
- Evaluation semantics
- Events semantics
- MCP conventions / Azure MCP server instrumentation

### 9.3 Troubleshooting Journey

For AI developers troubleshooting in production:

**Query and Explore (Measure what matters):**
- Determine root cause for declining quality of evaluation signals
- Use Kusto Query Language (KQL) queries to drill into telemetry data

**Set Up Alerts (Early warning signs):**
- Define alert rules based on KQL queries for proactive detection
- Configure thresholds and conditions for declining performance

### 9.4 AI Foundry Governance Partnerships

Simplifying governance without slowing developers down through governance partnerships.

## 10. References

- Azure AI Evaluations: https://aka.ms/evaluateazureai
- AI Red Teaming: aka.ms/LLM_Red_Teaming
- AI Red Teaming Agent Documentation: AI Red Teaming Agent - Azure AI Foundry | Microsoft Learn
- Automated Safety Scans: Run automated safety scans with AI Red Teaming Agent - Azure AI Foundry | Microsoft Learn
- Azure AI Agent Evaluation GitHub Action: GitHub Marketplace
- Azure AI Foundry Portal: AI.Azure.com
- Source Presentation: BRK168 - AI and Agent Observability in Azure AI Foundry and Azure Monitor_.pptx
