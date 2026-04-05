---
title: "Azure AI Foundry Governance"
description: "Deep dive into Azure AI Foundry governance capabilities including content safety, observability, evaluations, identity and access control, data protection, monitoring, and industry compliance."
author: "Paula Silva"
date: "2026-03-20"
version: "1.0.0"
status: "active"
tags: ["azure-ai-foundry", "governance", "content-safety", "observability", "evaluations", "responsible-ai", "compliance", "security"]
source: "../../sources/references/Azure AI Foundry Governance.PPTX"
artifact_type: "presentation-transcript"
client: "Grupo SURA"
---

# Azure AI Foundry Governance

> A comprehensive guide to Azure AI Foundry governance capabilities, covering content safety, observability, evaluations, red teaming, identity and access control, data protection, monitoring, tracing, and industry compliance for enterprise-ready AI.

## Change Log

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0.0 | 2026-03-20 | Paula Silva | Initial structured version from presentation transcript |

## Table of Contents

- [1. Deck Overview and Audience](#1-deck-overview-and-audience)
- [2. Governance Challenges in Generative AI](#2-governance-challenges-in-generative-ai)
- [3. Content Safety](#3-content-safety)
- [4. Trust Ecosystem](#4-trust-ecosystem)
- [5. Responsible AI Principles](#5-responsible-ai-principles)
- [6. Observability and Evaluations](#6-observability-and-evaluations)
- [7. Enterprise Setup and Management](#7-enterprise-setup-and-management)
- [8. Security and Access Control](#8-security-and-access-control)
- [9. Monitoring, Tracing, and Automation](#9-monitoring-tracing-and-automation)
- [10. Industry Compliance](#10-industry-compliance)
- [References](#references)

## 1. Deck Overview and Audience

| Field | Details |
|-------|---------|
| Speaker | STU (Specialist or TS) or Microsoft Spokesperson (Leader/Exec/SME) |
| Audience | AI/App Developers, Cloud Solution Architects, TDMs |
| Title | Azure AI Foundry Governance for Cross Solution Agent Workshop |
| Length and Version | Variable, last updated June 2025 |
| Content Level | Level 300 for external and internal use |
| Deck Contacts | Courtney Brewer and Azure AI Foundry PMM Team |
| Desired Outcomes | Drill down on Governance for AI Foundry |
| Usage Guide | Selection of Azure AI Foundry L300 Pitch Deck focusing only on governance. Share as PDF to reduce file size and ensure notes are not visible/accessible. |

### 1.1 Governance Topics Covered

- Content Safety
- Observability
- Evaluations (Weights and Biases)
- A/B experimentation
- Governance (network isolation, identity and access control, Entra agentic IDs, connections, data protections, Purview, policies, model governance, Credo, Saidot)
- Red teaming agent
- Monitoring (automated workflows)
- Tracing
- Industry compliance

## 2. Governance Challenges in Generative AI

Generative AI introduces new risk and needs to be managed with care:

- Understand performance trade-offs for agentic applications
- New attacks emerging and bad actors also using generative AI
- Privacy, security, and compliance complexity

**Manage enterprise-ready AI with confidence** by continuously monitoring and optimizing AI performance with configurable evaluations, safety filters, resources, and security controls:

- Utilize built-in AI safety tooling
- Manage resources, data, security, and compliance
- Operationalize and monitor workflows

### 2.1 Responsible Innovation is Iterative

The responsible AI lifecycle involves governing and defining your use case through iterative cycles of assessment, mitigation, and improvement.

### 2.2 Risk Mitigation Layers

Mitigation layers in Azure AI Foundry include:

- **System message layer:** Provides hidden instructions to your model with every user prompt, guiding the model's behavior and data retrieval to generate higher quality responses by default
- **Safety system layer:** Acts as a shield or firewall around your foundation model, detecting and filtering/blocking risky prompts before they reach your model and risky responses before they reach your end user
- **Model layer:** Your foundational model, including any fine-tuning performed by you or the model developer to improve performance and safety

## 3. Content Safety

### 3.1 Azure AI Content Safety Overview

Drive innovation with a built-in, comprehensive safety system:

- Monitor and discover risks in apps and agents
- Intervene and protect resources automatically
- Govern agent behavior and enforce policies

### 3.2 Safety System Components

| Component | Description |
|-----------|-------------|
| System message | Guides model behavior |
| Prompt shields | Protects against prompt injection |
| Microsoft Purview | Data security and governance |
| Custom categories and blocklists | Block entire topics, not just specific words |
| Groundedness Detection and Correction | Ensures factual accuracy |
| Task adherence | Keeps agents aligned to workflows |
| Microsoft Defender | Continuous threat detection and protection |

### 3.3 Content Safety Capabilities

- **Multimodal filtering:** Scan text, images, and multi-media to identify, block, and monitor harmful content
- **Customized systems:** Create blocklists and custom categories to block entire topics
- **Prompt shielding:** Identify and mitigate prompts that could expose you to prompt injection attacks
- **Protected materials:** Avoid outputting known or owned text content with protected materials detection

### 3.4 Task Adherence (Preview)

- **On task:** Keeps agents aligned to user goals, workflows, and policies
- **Escalates or blocks:** Triggers human-in-the-loop review or blocks tool use when misaligned
- **Built-in control:** Embedded in Azure AI Content Safety and Azure AI Foundry Agent Service

### 3.5 Guardrails and Controls

| Category | Subcategories |
|----------|--------------|
| Violent | Weapons, Bullying and intimidation, Terrorist and violent extremism, Stalking |
| Self-harm | Eating disorders, Bullying and intimidation |
| Sexual | Vulgar content, Prostitution, Nudity and pornography |
| Abuse | Child exploitation, child abuse, child grooming |
| Hate and unfairness | Race/ethnicity/nationality, Gender identity, Sexual orientation, Religion, Personal appearance and body size, Disability status, Harassment and bullying |
| Prompt injection | Direct attacks, Indirect attacks, Spotlighting |
| Ungrounded attributes | Fabricated, inaccurate, or unsupported claims |
| Protected materials | Copyrighted materials |
| Agent-specific | Task adherence |

## 4. Trust Ecosystem

### 4.1 Azure AI Foundry Trust Ecosystem

| Area | Service | Purpose |
|------|---------|---------|
| Secure Access | Microsoft Entra | Access controls and identities for apps, users, and agents |
| Regulation Compliance | Microsoft Purview | Regulation assessments, audit, and compliance |
| Policy and Controls | Microsoft Purview, Microsoft Intune, Azure AI Content Safety | Policies and management controls for agents |
| Data Security | Microsoft Purview | Sensitive data security and oversharing protection |
| Threat Detection and Response | Microsoft Defender | Threat prevention, detection, and response |

## 5. Responsible AI Principles

### 5.1 Microsoft's Responsible AI Principles

Microsoft first adopted its six AI principles in 2018, and they continue to drive policy, research, and engineering investments:

1. **Fairness**
2. **Reliability and Safety**
3. **Privacy and Security**
4. **Inclusiveness**
5. **Transparency**
6. **Accountability**

### 5.2 Microsoft Copyright Customer Commitment

Microsoft provides the Copilot Copyright Customer Commitment to protect customers using Microsoft AI services.

## 6. Observability and Evaluations

### 6.1 Azure AI Foundry Observability

Govern, monitor, and optimize the AI development lifecycle:

- **Develop with confidence**
- **Assess impact, safety, quality, and cost**
- **Operate and monitor in production**

Key areas:
- **Model selection and evaluation:** Enable cross-functional teams to continuously evaluate generative AI apps and models
- **Governance and Red Teaming:** Provide easy project creation, resource management, and enterprise-grade security, compliance, and governance
- **Monitoring and improvement:** Gain ongoing, comprehensive insight and analytics across your entire AI estate with real-time monitoring and optimization

### 6.2 End-to-End Observability and Simplified Governance

**Observability tools:**
- Evaluation
- Experimentation
- CI/CD Automation
- Prompt management
- Monitoring
- Tracing and Debugging

**Governance tools:**
- Projects
- Connected Resources
- Models and endpoints
- Users
- Quota
- Compute

Powered by Foundry Observability + Azure Monitor.

### 6.3 AI Governance Workflow

1. Intake/Register Use Case (Governance Lead, Auditor)
2. Risk/Policy Mapping (Your Gov Platform)
3. Azure AI Foundry Evaluation SDK (Quality Evaluators, Safety Evaluators, AI Reports) -- AI Developer
4. Archive Eval Results as Evidence

### 6.4 Evaluation Process

**Test Data:**
- Generate a test dataset for risk and safety, or
- Upload a test dataset targeting priority risks

**Evaluation results** include measurements and reasoning for human validation.

### 6.5 Evaluations are Iterative

| Phase | Activities |
|-------|-----------|
| Evaluate and Compare Models | Benchmarking, Manual model evaluations, Automated model evaluations |
| Evaluate Applications | Pre-production evaluation, Manual and automated evaluations |
| Continuous Monitoring | Post-production evaluation, Manual and automated/continuous evaluations |

### 6.6 Evaluation Best Practices

- Multiply your datasets and metrics
- Evaluate systematically using GenAIOps
- Review results as a team, with multiple points of view

### 6.7 Evaluating Agents

Across the development lifecycle:

| Stage | Activity |
|-------|---------|
| Local Development | Run agent evaluators with test data |
| CI/CD | Batch evaluation runs on check-in and deploy |
| Production | Run evaluators on real user inputs and use traces to debug issues |

### 6.8 Evaluation Metrics

**Quality:** Groundedness, Coherence, Fluency, Relevance, Retrieval Score, Similarity, NLP Metrics (e.g., F1 Score)

**Risk and Safety:** Jailbreak Defect, Hate and Unfairness, Sexual, Violence, Self-Harm, Protected Material

**Agents:** Intent Resolution, Tool Call Accuracy, Task Adherence, Response Completeness

**Additional:** Ungrounded Attributes, Code Vulnerability

### 6.9 Test Data Generation

- Test data should reflect real-world interactions including edge cases
- Simulate adversarial and non-adversarial interactions with any endpoint
- Employ targeted prompts developed by Microsoft Research or use your own seed prompts

### 6.10 AI Red Teaming Agent

Accelerate AI risk discovery with PyRIT integration. Available on GitHub.

### 6.11 A/B Experimentation

Experiment with models, workflows, and scale using CI/CD workflows in Foundry Observability.

### 6.12 Weights and Biases Collaboration

Evaluate, monitor, and iterate on fine-tuned models through the Weights and Biases integration in Foundry Observability.

## 7. Enterprise Setup and Management

### 7.1 Azure Management Layers

Delivering management tools for AI developers, IT administrators, and operational teams:

- **Azure AI Foundry:** Customize, share connections, compute, base models; govern quota and usage
- **Azure Portal:** Platform setup, govern security

### 7.2 Enterprise Setup

| Area | Description |
|------|-------------|
| Projects | Organize work and resources |
| Developers | Build and deploy AI models |
| IT Admins and Operations | Manage infrastructure |
| Agent Governance | Control agent behavior |
| Connectivity | Data integration |
| Compute, Quota, Storage | Resource management |
| Enterprise Security | Access and compliance controls |

### 7.3 Simplified Setup

Evolution from many different resources and SDKs to simplified setup and coding with the Foundry SDK and Azure OpenAI SDK, with the ability to attach dedicated resources for enterprise scale and management.

**Foundry projects** provide simple setup and coding with optional connections to AI Foundry, Azure OpenAI, AI Search, Storage, Fabric, Azure Monitor, and more.

## 8. Security and Access Control

### 8.1 Enterprise Promises

| Feature | Description |
|---------|-------------|
| Network isolation | Managed VNET, private link support, logging |
| Identity and access control | Managed identity, AAD, RBAC, ABAC |
| Data protection | Microsoft-managed or Customer-managed keys, TLS 1.2 |
| Policies and monitoring | Azure Monitor and audit logs, Azure Policy |
| Quota and cost management | Budgeting, auditing, and shared quota tools |
| Planning and deployment | ARM / Bicep / Terraform code templates for infra |
| Platform trust | Data protection, GDPR compliance, transparency on OS/container updates, vulnerability management |

### 8.2 Network Isolation

Secure your workspaces and compute resources with managed VNET and private link support.

### 8.3 Credential-less Support for Storage

Support for credential-less access patterns to storage resources.

### 8.4 Identity and Access Control (RBAC)

| Persona | Role | Purpose |
|---------|------|---------|
| IT admin | Owner of Azure AI hub resource | Ensure the hub resource is set up to enterprise standards; assign Contributor or Azure AI Developer roles |
| Managers | Contributor or Azure AI Developer on hub | Manage the AI hub, audit compute resources, audit connections, create shared connections |
| Team lead/Lead developer | Azure AI Developer on hub | Create projects for their team and create shared resources (compute and connections) at the hub level |
| Team members/developers | Contributor or Azure AI Developer on Project | Build and deploy AI models within a project; create assets such as computes and connections |

### 8.5 Entra IDs for AI Agents

- Built-in identifications for AI agents
- Embedded libraries and configurations
- Audit agent actions
- Manage AI agent access to data and resources

### 8.6 Connections Management

1. Specify connection sources while securely storing authentication information in Key Vault
2. Configure connection privileges; developers can share connections based on project needs
3. Use connections to create model deployments, access data sources, or consume resources throughout Azure AI Foundry

### 8.7 Data Protection

Add your own data encryption layer on top of built-in encryptions. Resources include Blob Storage, Azure AI Search, Azure CosmosDB within both your resource group and Microsoft-managed resource groups.

### 8.8 Secure Governance Flow

- Prompt attacks blocked by Foundry Content Safety
- Sensitive data labeling and protection from Microsoft Purview
- Application context for developers: design, customize, and manage AI apps and agents at scale
- Malicious activity enriched with threat intelligence signals (Security teams)
- SecOps investigation in Defender and Purview

### 8.9 Model Governance

Self-serve experiences, customizable configurations, and policy oversight for enhanced agility, security, and compliance in Foundry Observability.

## 9. Monitoring, Tracing, and Automation

### 9.1 Continuous Monitoring in Production

The Foundry Observability difference:
- Evaluate workflow quality
- Keep track of operational metrics
- Configure alerts

### 9.2 Monitoring Capabilities

- Models and Applications monitoring
- Online Evaluation
- Tracing for Debugging
- Azure Monitor Alerts and Dashboards
- Enhanced monitoring for Agents
- Continuous Monitoring and Evaluation for Agents
- Resource Usage and Cost tracking
- Single pane-of-glass dashboard

### 9.3 Automate Workflows

Streamline and automate the development lifecycle of your LLM-powered applications with Foundry Observability.

### 9.4 Tracing and Debugging

The Foundry Observability difference:
- Gain comprehensive insights into app workflows
- Facilitate quick resolution of performance bottlenecks
- Streamline debugging

## 10. Industry Compliance

Azure AI Foundry supports the following compliance certifications:

| Certification |
|--------------|
| CSA STAR Certification |
| FedRamp |
| GDPR |
| GSMA SAS-SM |
| GxP |
| HDS |
| HIPAA BAA |
| HITRUST |
| ISO 9001, 20000, 22301, 27001, 27017, 27018, 27701 |
| PCI 3DS, DSS |
| Australia IRAP |
| Spain ENS High |
| Singapore OSPAR |
| UK Cyber Essentials Plus |
| SOC (coming soon) |

## References

1. Azure AI Foundry Governance Pitch Deck (Microsoft Internal, Level 300)
2. Azure AI Content Safety Documentation - Microsoft Learn
3. Azure AI Foundry Observability Documentation - Microsoft Learn
4. Microsoft Responsible AI Principles
5. Microsoft Copyright Customer Commitment
