---
title: "Securing Azure AI Apps and Agents L200"
description: "L200 guide on securing and governing custom AI apps and agents with Microsoft Security, covering agent identity management, threat protection, data security, and regulatory compliance using Microsoft Entra, Defender, Purview, and Azure AI Foundry."
author: "Paula Silva"
date: "2026-03-20"
version: "1.0.0"
status: "active"
tags:
  - AI Security
  - Azure AI Foundry
  - Microsoft Defender
  - Microsoft Purview
  - Microsoft Entra
  - Agent Identity
  - Prompt Injection
  - Data Loss Prevention
  - Compliance
  - Zero Trust
client: "Grupo SURA"
---

# Securing Azure AI Apps and Agents L200

> A comprehensive guide on securing and governing Azure AI apps and agents with Microsoft Security -- covering agent sprawl management, threat protection, data leakage prevention, and regulatory compliance using Microsoft Entra, Defender, Purview, and Azure AI Foundry.

## Change Log

| Version | Date       | Author       | Changes          |
|---------|------------|--------------|------------------|
| 1.0.0   | 2026-03-20 | Paula Silva  | Initial version  |

## Table of Contents

- [1. Market Landscape](#1-market-landscape)
- [2. Security Challenges in AI Transformation](#2-security-challenges-in-ai-transformation)
- [3. Microsoft Security for AI Strategy](#3-microsoft-security-for-ai-strategy)
- [4. Managing Agent Sprawl and Identity](#4-managing-agent-sprawl-and-identity)
- [5. Protecting Against AI Threats](#5-protecting-against-ai-threats)
- [6. Preventing Data Leakage](#6-preventing-data-leakage)
- [7. Regulatory Compliance and Governance](#7-regulatory-compliance-and-governance)
- [8. Comprehensive Security Summary](#8-comprehensive-security-summary)
- [References](#references)

---

## 1. Market Landscape

### 1.1 AI Transforming Industries

AI apps and agents are transforming industries and business functions across:

- **Healthcare** -- AI diagnostics, patient onboarding, clinical assistant agents
- **Customer Service** -- 24/7 availability bots, routine automation, quality standardization
- **Finance** -- Robo-advisors, AI-driven fraud detection, AI-based credit scoring
- **Sales and Marketing** -- Personalized engagement, predictive lead management, dynamic selling
- **Retail** -- Personalized recommendations, AI-driven inventory forecasting, customer service chatbots
- **Education** -- AI tutoring agents, personalized learning paths, automated grading
- **Supply Chain** -- Predictive forecasting, intelligent route planning, continuous monitoring
- **Manufacturing** -- Predictive maintenance, AI-driven quality control, supply chain optimization
- **Human Resources** -- Recruitment agents, individualized programming, predictive retention

### 1.2 Scale of AI Innovation

1.3 billion projected number of agents businesses will have by 2028.

---

## 2. Security Challenges in AI Transformation

### 2.1 Key Concerns

| Challenge | Statistic | Source |
|-----------|-----------|--------|
| **Agent sprawl and resource access** | 82% of leaders expect to use agents in the next 12-18 months | Microsoft Work Trend Index 2025 |
| **Data oversharing and leakage** | 80% of leaders cited leakage of sensitive data as main concern | ISMG Q3 2023 |
| **Shadow AI, new threats and vulnerabilities** | 88% of organizations are concerned about indirect prompt injection attacks | Gartner, March 2025 |
| **Regulatory compliance** | 55% of leaders lack understanding of how AI is and will be regulated | ISMG Q3 2023 |

### 2.2 The Expanding Threat Landscape

| Layer | Threats |
|-------|---------|
| **AI usage** | Sensitive information disclosure, shadow IT/harmful third-party LLM apps |
| **AI agents and applications** | Intent breaking, misbehavior, prompt injection (UPIA/XPIA), tools misuse, data leak/exfiltration, memory and context poisoning, insecure MCP servers, agent sprawl |
| **AI platform and model** | Training data poisoning, model theft |

Referenced frameworks: MITRE ATLAS, MSRC AI Bug Bar, OWASP Top 10 for LLM, OWASP Top 10 for ML.

### 2.3 Fragmented Security Slows Innovation

A fragmented security approach slows innovation and compounds risk across the data layer, AI platform and model layer, AI apps and agents layer, and AI usage layer.

---

## 3. Microsoft Security for AI Strategy

### 3.1 Integrated Protection from Code to Runtime

Security layers for AI solutions:

- **Content Safety + AI Red Teaming** -- evaluate and test AI apps
- **Secure Dev Workflows** -- build securely from the start
- **Identity + Access Management** -- control who and what accesses AI
- **Security Posture + Threat Protection** -- monitor and defend
- **Data Security + Compliance** -- protect sensitive data and meet regulations

### 3.2 Microsoft Security Foundation

- **Azure AI Foundry** -- most popular and enterprise-ready AI platform
- **Microsoft Entra** -- identity and access management
- **GitHub Advanced Security** -- secure development workflows
- **Microsoft Defender** -- threat protection for AI
- **Microsoft Purview** -- data security and compliance

Key outcomes:
- Faster detection and response with 50% reduction in false positives and 30% decrease in time to investigate and remediate threats (Forrester TEI study, 2024)
- Security built-in natively across Azure, AI Foundry, GitHub, Fabric, and Copilot

### 3.3 Layered Security Model

- Identity and access
- AI data security
- AI network perimeter
- Guardrails and compliance policies
- AI threat protection
- AI infrastructure security

---

## 4. Managing Agent Sprawl and Identity

### 4.1 The Problem: Unseen = Unsecured

- Unknown and unmanaged agents
- No access control and excessive permissions
- No monitoring and high risks of misuse

### 4.2 Microsoft Entra Agent ID

Identity is the first step to secure agents:

- Inventory and assign identities to all AI agents
- Enforce least privilege and protect access
- Enable monitoring and auditing

**Entra Agent ID capabilities:**

| Capability | Status |
|-----------|--------|
| Authentication (Azure AI Foundry) | Available now |
| Authorization (Copilot Studio) | Available now |
| Identity Protection (Security Copilot) | Coming soon |
| Access Governance (Microsoft 365 Copilot) | Coming soon |
| Visibility (Third-party) | Coming soon |

Link: [aka.ms/agentid](https://aka.ms/agentid)

### 4.3 End-to-End Agent Identity Flow

**Start secure:**
1. Developers create an AI agent using Azure AI Agent Service
2. Automatically assign an agent Entra Agent ID

**Stay secure:**
3. Security teams gain visibility into all AI agents in Microsoft Entra Admin Center
4. Apply Conditional Access policies, Identity Governance, auditing, and monitoring

### 4.4 Task Adherence in Azure AI Foundry

Keeping agents on track -- ensuring agents perform only intended tasks (coming soon).

---

## 5. Protecting Against AI Threats

### 5.1 AI Security Posture Management

Discover your AI stack and manage vulnerabilities across multi-cloud and multi-model environments:

- What AI models, MCPs, and components are deployed?
- What datasets are being used as grounding data?
- Are there common vulnerability exposures (CVEs)?
- What are the direct and indirect risks for the AI stack?

Capabilities:
- Gain visibility across Azure OpenAI, Azure AI Foundry, Azure ML, Amazon Bedrock, Google Vertex AI
- Detect AI models in use including MaaS, custom-built, and fine-tuned models
- Map attack paths to find exploitable risks to AI workloads
- Identify and remediate cross-cloud misconfigurations and attack paths
- Single pane of glass over data and AI

### 5.2 AI Red Teaming

Prepare AI against vulnerabilities and threats with an automated red teaming tool:

- Curated adversarial seed prompts and attack strategies
- AI red teaming agent in Azure AI Foundry enables developers to assess AI apps and agents against security and safety risks

### 5.3 Threat Protection for AI Services

**Azure AI Content Safety and Microsoft Defender:**

- Prompt attacks blocked by Azure AI Content Safety
- Sensitive data labeling and protection from Microsoft Purview
- Malicious activity enriched with threat intelligence signals
- Investigation in Defender XDR or Sentinel with automatic response

### 5.4 Prompt Injection Protection

- Foundry uses Content Safety Prompt Shields to detect and block prompt injection attacks
- Correlate incidents with 84 trillion signals per day
- High-fidelity alerts with native integration

### 5.5 Out-of-the-Box Threat Detections

**Suspicious content:** Jailbreak (malicious intent), secrets and sensitive data, malicious URLs, encodings and manipulations

**Suspicious behaviors:** User behavior, application behavior, tool behavior, access parameters (powered by Microsoft Threat Intelligence)

### 5.6 Threat Protection Capabilities

- Continuously monitor for malicious activity powered by Microsoft Threat Intelligence
- Detect and respond to attacks such as jailbreak, sensitive data exposure, and credential theft
- Receive contextual security alerts with supporting evidence (IP address, malicious prompt evidence, sensitive information types)
- Correlate and contextualize malicious events into robust security incidents with XDR and SIEM

---

## 6. Preventing Data Leakage

### 6.1 Data Security with Microsoft Purview

| Capability | Description |
|-----------|-------------|
| **Data Security Posture Management** | Discover and classify sensitive data in AI interactions; inherit and honor sensitivity labels in AI outputs |
| **Information Protection + Data Loss Prevention** | Prevent AI from processing certain documents; block AI interactions containing sensitive data |
| **Insider Risk Management** | Detect and investigate risky user activities in AI apps and agents that may result in data security incidents |

### 6.2 DSPM for AI

- Consolidated view of data security posture effectiveness
- Actionable recommendations from a centralized solution
- AI-powered deep dive analysis to uncover hidden data risks in natural language
- Continuous improvement to strengthen data security program

### 6.3 Azure AI Foundry + Microsoft Purview Integration

**Start secure:** Developers enable AI apps and agents to understand and honor data security controls defined in Microsoft Purview

**Stay secure:** Data Security teams define and create data security controls; security teams investigate with Defender XDR or Sentinel

Features:
- Sensitive data detected and redacted or blocked
- Anomaly activities monitored
- Granular inline protection controls
- Native integration, no developer effort required

### 6.4 PII Content Filter

PII Content Filter available in Chat Playground within Azure AI Foundry.

---

## 7. Regulatory Compliance and Governance

### 7.1 Global AI Regulations

Key regulations and standards:

- ISO 42001, ISO 23894
- EU AI Act
- NIST AI Risk Management Framework
- Artificial Intelligence and Data Act (AIDA) -- Canada
- Digital India Act
- Model AI Governance Framework -- Singapore
- Estrategia Brasileira de Inteligencia Artificial (EBIA)
- AI Action Plan
- Interim Measures for the Management of Generative AI Services -- China

### 7.2 Governing AI Projects

- Govern AI interactions: audit logs, lifecycle management, eDiscovery, and communication compliance
- Document AI project details and evaluation metrics: model name, version, purpose, evaluation overview (groundedness, sexual content defect rate, friendliness scores)

### 7.3 Azure AI Foundry Evaluations

Evaluate AI apps with test data and evaluators:

**Quality evaluations:** Groundedness, Coherence, Fluency, Relevance, Retrieval Score, Similarity, NLP Metrics (F1 Score)

**Risk and Safety evaluations:** Jailbreak Defect, Hate and Unfairness, Sexual, Violence, Self-Harm, Protected Material

**Agent evaluations:** Intent Resolution, Tool Call Accuracy, Task Adherence, Response Completeness

**Additional:** Ungrounded Attributes, Code Vulnerability, Custom Evaluators

### 7.4 AI Reports

AI reports enable developers to record model details and security configurations to meet compliance requirements for high-risk apps.

### 7.5 End-to-End Compliance Flow

**Start secure:**
1. Developers create an AI agent/app
2. Compliance team assesses compliance posture and provides types of risks requiring evaluation

**Stay secure:**
3. Developers evaluate security, safety, and quality risks with Foundry evaluation and AI red team agent
4. AI reports shared with compliance team
5. Compliance team collects AI reports as evidence in Microsoft Purview
6. Compliance team assesses posture with step-by-step guidance in Microsoft Purview

### 7.6 Communication Compliance

Microsoft Purview Communication Compliance detects non-compliant content in Copilot interactions.

---

## 8. Comprehensive Security Summary

### 8.1 Security Capabilities by Category

**Manage agent sprawl and reduce risks:**
- Agent identity management (Entra)
- DSPM for AI
- Data security and compliance
- Content safety task adherence
- Task adherence evaluation
- Security posture management for AI Agents

**Protect AI against vulnerabilities and emerging threats:**
- Quality, safety, and security controls evaluation and AI red teaming (Foundry)
- Security posture management for AI assets (Defender)
- Model governance policy
- Content safety prompt shield
- Threat protection for AI workloads

**Prevent data leak and inaccuracy:**
- Access and endpoint controls (Entra)
- SaaS app security
- DSPM for AI (Purview)
- Data classification, labeling, DLP
- Anomaly and risky activities detection
- Data governance
- Mitigation for ungrounded content (Foundry)

**Govern AI to comply with regulatory requirements:**
- Compliance assessments against AI regulations and standards (Purview)
- AI discovery and catalog
- Prompt and response audits, lifecycle management, eDiscovery, communication compliance
- AI reports for developers to log project details and controls (Foundry)
- Mitigation for harmful content and protected materials

---

## References

- Secure for AI webpage: [aka.ms/SecureGovernAI](https://aka.ms/SecureGovernAI)
- Security for AI announcement: [aka.ms/S4AI/blog](https://aka.ms/S4AI/blog)
- Security for AI demo: [aka.ms/S4AzureAIDemo](https://aka.ms/S4AzureAIDemo)
- Security for AI technical documentation: [aka.ms/security-for-AI](https://aka.ms/security-for-AI)
- Microsoft Entra Agent ID: [aka.ms/agentid](https://aka.ms/agentid)
- Forrester TEI of Microsoft Defender for Cloud, 2024
- Microsoft Digital Defense Report 2025
- Source presentation: Securing Azure AI Apps and Agents L200.PPTX
