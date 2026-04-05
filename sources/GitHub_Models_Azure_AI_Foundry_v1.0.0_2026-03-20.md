---
title: "GitHub Models and Azure AI Foundry Customer Presentation"
description: "Customer-facing presentation on developing, building, and deploying LLM applications using GitHub Models and Azure AI Foundry, covering model experimentation, prompts-as-code, CI/CD evaluation, and enterprise-grade production deployment."
author: "Paula Silva"
date: "2026-03-20"
version: "1.0.0"
status: "active"
tags:
  - GitHub Models
  - Azure AI Foundry
  - LLM Applications
  - Prompts-as-Code
  - Model Evaluation
  - CI/CD
  - Enterprise AI
  - Grupo SURA
---

# GitHub Models and Azure AI Foundry Customer Presentation

> This document covers how to develop, build, and deploy LLM applications using GitHub Models and Azure AI Foundry, spanning model experimentation, prompts-as-code workflows, CI/CD evaluation integration, and enterprise-grade production deployment.

## Change Log

| Version | Date       | Author       | Changes         |
|---------|------------|--------------|-----------------|
| 1.0.0   | 2026-03-20 | Paula Silva  | Initial version |

## Table of Contents

- [1. Generative AI Trends and Context](#1-generative-ai-trends-and-context)
- [2. GitHub Models Overview](#2-github-models-overview)
- [3. Model Experimentation and Prototyping](#3-model-experimentation-and-prototyping)
- [4. Prompts-as-Code Workflow](#4-prompts-as-code-workflow)
- [5. CI/CD and Deployment](#5-cicd-and-deployment)
- [6. Azure AI Foundry for Enterprise Production](#6-azure-ai-foundry-for-enterprise-production)
- [7. Security and Governance](#7-security-and-governance)
- [8. Getting Started](#8-getting-started)
- [9. References](#9-references)

## 1. Generative AI Trends and Context

### 1.1 Key Market Trends

- Organizations are experimenting with multiple models
- Leaders expect agents to be integrated into company AI strategy in the next 12-18 months
- Many generative AI experiments have not moved to production

Source: Microsoft Work Trend Index 2025, Andreessen Horowitz, Deloitte Insights

### 1.2 The Evolution of App Development

| Traditional (Modern Apps) | AI-Powered (Intelligent Apps) |
|---|---|
| Deterministic | Probabilistic |
| Writing Code | Writing Prompts |
| Building Features | Creating Agents |
| Testing | Evaluation |

### 1.3 Common Developer Needs

- Rapidly prototype, build, and deploy to share concepts with customers
- Easy experimentation and evaluation to quickly test prompts, models, and datasets
- Secure, scalable, production-ready AI platform to manage AI applications and agents

## 2. GitHub Models Overview

### 2.1 Core Value Proposition (Public Preview)

GitHub Models extends AI across the software lifecycle by integrating across the developer toolchain from IDE to CI/CD to Azure deployment:

- **Jumpstart** model experiments and prototyping directly in GitHub
- **Prompt engineer** with a familiar workflow for a prompts-as-code approach
- **Simplify and automate** deployment from proof of concept to production

### 2.2 AI Across the Development Lifecycle

| Layer | Tools |
|---|---|
| IDE Extensibility | Visual Studio Code, Azure AI Toolkit (Public Preview) |
| Repos and Pipelines | GitHub Enterprise, GitHub Actions |
| Cloud Platform | Azure AI Foundry, Azure Cloud |

### 2.3 Azure AI Toolkit for VS Code

- Browse the model catalogue
- Interact with the model playground
- Create and optimize prompts
- Bypass rate limits with seamless model deployment
- Test AI models against datasets
- Customize models for use cases

### 2.4 Control, Security, and Scale

- Everything runs on GitHub and Azure infrastructure
- Your data stays secure and is never leveraged for training models
- Org-level model controls to choose which models are available to groups

## 3. Model Experimentation and Prototyping

### 3.1 Simplify Discovery and Interaction

- Discover models in a GitHub-native model catalogue powered by Azure AI
- One API key, access to 40+ models with no deployment or maintenance needed
- Stay within your IDE via VS Code extensions or the GitHub Models CLI

### 3.2 Compare and Evaluate Models

- Compare model output side-by-side using lightweight evaluations built into each repo
- Get suggestions on how different models can generate faster or cheaper responses
- Adjust model parameters to optimize response length, control randomness, and reduce repetition
- Score outputs on quality, relevance, or any metric you define using custom evaluators or LLMs as judges

### 3.3 Model Evaluations with Models CLI

Run model evaluations natively embedded in the GitHub workflow.

### 3.4 Centralized Model Management

- Bring your own LLM API keys to connect external or custom models
- Enforce organization standards and monitor model usage
- Establish budgets to avoid unexpected costs
- Use the GitHub Models REST API to automate and integrate with enterprise workflows

## 4. Prompts-as-Code Workflow

### 4.1 Craft, Test, and Define Prompts

- Define and enforce a required JSON schema for responses directly in the prompt editor UI
- Add prompt variables in evaluation to catch response mistakes early
- Leverage standard GitHub commit and pull request flow for prompt and model changes

### 4.2 Version Control for Prompts

- Treat AI inputs as first-class development assets, just like source code
- Store, version, and manage `.prompt.yml` files in-repo
- Preview diffs and roll back changes anytime

### 4.3 Collaborative Prompt Engineering

- **Collaborate with AI:** Built-in prompt editor with AI suggestions for better prompts
- **Collaborate among developers:** Pull request workflows for safe, familiar collaboration
- **Collaborate with broader teams:** Simple visual interface for non-technical team members

### 4.4 Multi-Turn Prompt Editor

Up to four rounds of user and assistant messages directly in `.prompt.yml`.

## 5. CI/CD and Deployment

### 5.1 GitHub Actions Integration

- Automate evaluation within CI/CD pipelines using the Azure AI Evaluation GitHub Action
- Out-of-the-box and custom evaluators
- Authenticate requests to GitHub Models using the built-in token from GitHub Actions

### 5.2 One-Click Deployment to Azure AI Foundry

- Enhance AI features with multiple data sources, prompt orchestration, RAG, and multi-agent workflow automation
- Securely govern AI in production with network isolation, identity and access controls, and data encryption
- Simplify deployment and management to the cloud

## 6. Azure AI Foundry for Enterprise Production

### 6.1 Enterprise-Grade Production at Scale

- **Enable enterprise governance:** Easy project creation, resource management, enterprise controls for security, privacy, compliance
- **Scale in production:** Scale AI for websites, applications, and production environments
- **Operationalize and monitor:** Token usage, cost, latency, user feedback, quality and safety of outputs

### 6.2 Observability Throughout GenAIOps Lifecycle

| Component | Purpose |
|---|---|
| Prompty / Tracing | Prompt Management / Evaluation and Debugging |
| Azure AI Agent Service / LangChain / Semantic Kernel | Orchestration |
| GitHub Actions | Automation |
| Azure Monitor | Monitoring |

### 6.3 The Azure AI Foundry Difference

- Centralized management and governance experience
- Hubs and Projects, Models and Endpoints, Connected Resources, Quota management
- AI reports, Users, Compute management

### 6.4 Monitoring and Observability in Production

- Evaluate quality of workflows with rich set of pre-built metrics
- Enable safety metrics to monitor harmful content
- Track operational metrics for performance, cost-efficiency, and user satisfaction
- Configure alerts for violations based on organizational targets

### 6.5 Enterprise-Grade Security

- **Identity and access management:** Built-in roles for cross-functional teams
- **Network security:** Streamlined network isolation
- **Data protection and encryption:** Secure data in transit and at rest with default or customer-managed keys
- **Plan deployments:** IaC templates and landing zone reference implementations
- **Costs and quotas:** Centrally plan and manage costs, quotas, and autoscaling

### 6.6 Customer Adoption

60,000+ customers build with Azure AI Foundry.

## 7. Security and Governance

### 7.1 Platform Summary

| Platform | Capabilities |
|---|---|
| GitHub Models | Rapid prototyping, familiar GitHub workflow, test and experiment safely, simplify deployment to Azure |
| Azure AI Foundry | Comprehensive model catalog, powerful AI services at scale, evaluate and ensure content safety, continuous monitoring and governance |

## 8. Getting Started

- Start prototyping models for free by enabling GitHub Models in your repos
- Bring your AI to enterprise-readiness by connecting your Azure AI Foundry key
- Provide feedback: gh.io/models/feedback

## 9. References

- GitHub Models: Public Preview
- Azure AI Foundry: https://ai.azure.com
- GitHub Models Feedback: gh.io/models/feedback
- Source Presentation: GitHub Models and Azure AI Foundry Customer Presentation.PPTX
