---
title: "GBB Academy - Microsoft Defender for Cloud AI Security"
description: "GBB Academy session covering Microsoft Defender for Cloud capabilities for securing AI applications and agents, including AI security posture management, threat detection, OWASP LLM top 10 mapping, and roadmap for AI agent security."
author: "Paula Silva"
date: "2026-03-20"
version: "1.0.0"
status: "active"
tags:
  - Microsoft Defender for Cloud
  - AI Security
  - OWASP
  - AI-SPM
  - Threat Detection
  - GenAI Security
  - Copilot Studio
  - Azure AI Foundry
  - Grupo SURA
---

# GBB Academy - Microsoft Defender for Cloud AI Security

> This document captures the GBB Academy session on securing AI applications and agents using Microsoft Defender for Cloud, covering AI security posture management, threat detection, OWASP LLM Top 10 mapping, and the roadmap for comprehensive AI agent security across clouds.

## Change Log

| Version | Date       | Author       | Changes         |
|---------|------------|--------------|-----------------|
| 1.0.0   | 2026-03-20 | Paula Silva  | Initial version |

## Table of Contents

- [1. Session Overview](#1-session-overview)
- [2. Customer Situation and AI Risks](#2-customer-situation-and-ai-risks)
- [3. OWASP Top 10 for LLM Applications](#3-owasp-top-10-for-llm-applications)
- [4. Microsoft Defender for Cloud Overview](#4-microsoft-defender-for-cloud-overview)
- [5. AI Security Posture Management](#5-ai-security-posture-management)
- [6. Threat Detection for AI Apps](#6-threat-detection-for-ai-apps)
- [7. AI Agent Security](#7-ai-agent-security)
- [8. AI Model Supply Chain Security](#8-ai-model-supply-chain-security)
- [9. OWASP Coverage and Feature Mapping](#9-owasp-coverage-and-feature-mapping)
- [10. Roadmap](#10-roadmap)
- [11. References](#11-references)

## 1. Session Overview

### 1.1 Session Details

- **Presenters:** Dick Lake (Senior Product Manager), Vasavi Pasula (Partner Product Manager)
- **Audience:** AI Security GBBs (all sessions required)
- **Format:** Recorded session with Q&A in chat

### 1.2 Agenda

1. Why AI security matters
2. What is available today
3. How to enable it
4. What is coming next

## 2. Customer Situation and AI Risks

### 2.1 Key Concerns

| Concern | Statistic |
|---|---|
| Data Leakage | 63% of security leaders concerned about leakage of sensitive data |
| Oversharing | 60% of security leaders concerned about unauthorized data access |
| Inappropriate Use of Personal Data | 55% of security leaders concerned about exposure of personal data |
| Regulatory Compliance | Non-compliance fines up to 20 million EUR or 4% of global annual revenue |

### 2.2 New Risks and Threats

GenAI introduces new attack surfaces and amplified risks:

**New Attack Surfaces:**
- Prompts and Responses
- AI orchestration
- Training data
- Plugins/skills
- Models
- RAG data

**Amplified and New Risks:**
- Indirect prompt injection
- Jailbreak
- Data leakage
- Hallucinations
- Model vulnerability

**Traditional Threat Vectors Still Apply:**
- Application, Identity, Endpoints, Cloud, Network, Data

### 2.3 AI Data Security Challenges

- AI makes data discovery easy, requiring fixes to existing data discovery, classification, and excessive permissions
- AI increases value of data, increasing urgency to protect from attackers
- AI introduces new avenues of potential data leakage through AI applications and models

## 3. OWASP Top 10 for LLM Applications

| ID | Threat | Description |
|---|---|---|
| LLM01 | Prompt Injection | Manipulates LLM through crafted inputs causing unintended actions |
| LLM02 | Insecure Output Handling | LLM output accepted without scrutiny, exposing backend systems |
| LLM03 | Training Data Poisoning | Manipulating data to introduce vulnerabilities, backdoors, or biases |
| LLM04 | Model Denial of Service | Resource-heavy operations causing service degradation or high costs |
| LLM05 | Supply Chain Vulnerabilities | Compromised components, third-party datasets, pre-trained models |
| LLM06 | Sensitive Information Disclosure | LLMs may reveal confidential data in responses |
| LLM07 | Insecure Plugin Design | Plugins with insecure inputs and insufficient access control |
| LLM08 | Excessive Agency | LLM-based systems taking actions with unintended consequences |
| LLM09 | Overreliance | Overly depending on LLMs without oversight |
| LLM10 | Model Theft | Unauthorized access, copying, or exfiltration of proprietary LLM models |

## 4. Microsoft Defender for Cloud Overview

### 4.1 Comprehensive Code to Runtime Security

Microsoft Defender for Cloud provides multicloud security with:

- **CSPM + CIEM:** Contextual and prioritized security posture management across the entire cloud application lifecycle
- **CWP + CDR:** Near real-time detection and response for compute and AI workloads, data and APIs in a unified XDR experience
- **AppSec + CI/CD Security:** Prevent vulnerabilities, misconfiguration, secrets in code and secure software supply chain

### 4.2 Secure AI Apps from Code to Runtime

| Capability | Status |
|---|---|
| AI Security Posture Management (AI-SPM) | General Availability |
| Threat Detection for AI Apps | General Availability |

Supported across Azure, AWS, and GCP.

## 5. AI Security Posture Management

### 5.1 Defender CSPM for AI

- Identify and remediate cross-cloud misconfigurations and attack paths across AI pipelines
- Detect AI models in use including Model as a Service (MaaS), custom-built, and fine-tuned models
- Map attack paths to find direct and indirect exploitable risks to AI workloads
- Single pane of glass over Data and AI for urgent issues and insights
- Gain visibility across Azure OpenAI Service, Azure AI Foundry, Azure ML, Amazon Bedrock, and Google Vertex AI

## 6. Threat Detection for AI Apps

### 6.1 Defender for AI Services

- Detect and respond to attacks: jailbreak attacks, ASCII smuggling, credential theft
- Receive contextual security alerts with supporting evidence (IP address, malicious prompt evidence, sensitive information types)
- Continuously monitor for malicious activity powered by Microsoft threat intelligence
- Correlate and contextualize malicious events into robust security incidents with XDR and SIEM tool integrations

### 6.2 Defender for AI vs. Azure AI Content Safety

These are complementary services - Defender for AI provides security monitoring and alerting, while Azure AI Content Safety provides content filtering and moderation.

### 6.3 MITRE ATT&CK Alert Mapping

| Alert | MITRE Tactic |
|---|---|
| Detected credential theft attempts | Credential Access, Lateral Movement, Exfiltration |
| Jailbreak attempt blocked by Prompt Shields | Privilege Escalation, Defense Evasion |
| Jailbreak attempt detected by Prompt Shields | Privilege Escalation, Defense Evasion |
| Corrupted AI app directed phishing attempt | Impact (Defacement) |
| Phishing URL shared in AI application | Impact (Defacement), Collection |
| Phishing attempt detected | Collection |
| Suspicious user agent detected | Execution, Reconnaissance, Initial access |
| ASCII Smuggling prompt injection detected | Impact |
| Access from Tor IP | Execution |
| Access from suspicious IP | Execution |
| Suspected wallet attack - recurring requests | Impact |
| Suspected wallet attack - volume anomaly | Impact |
| Access anomaly in AI resource | Execution, Reconnaissance, Initial access |
| Suspicious invocation by service principal | Initial access |
| (Preview) Suspicious anomaly in sensitive data | Collection |
| (Preview) Anomalous tool invocation | Execution |

### 6.4 Pricing Update

Defender for AI Services received a 60% price reduction effective August 1st.

## 7. AI Agent Security

### 7.1 The Shift from AI Apps to AI Agent Systems

An AI agent is an autonomous microservice accountable for tasks in a dynamic environment. An AI Agent System is a framework that manages and coordinates multiple AI agents working together.

### 7.2 Secure AI Agents with Microsoft Defender

From Creation to Runtime across clouds, agent systems, and devices:

**Start Secure (AI Security Posture Management):**
- Discovery of agents and tools (including MCP), Agent Entra IDs
- Recommendations for AI Foundry projects, agent instructions, security configuration
- Attack paths targeting Agent tools, root agents, AI Foundry projects, and agents with sensitive data

**Stay Secure (Threat Detection for AI Agents):**
- User to Agent and Access pattern detections
- Agent to tool detections (RAI mitigations, tool invocation)
- Intent-based detections with greater than 80% OWASP coverage
- Blocking capability (kill action/run)

### 7.3 Supported Agent Systems

- Azure AI Foundry
- Copilot Studio
- Copilot
- AWS Bedrock
- GCP Vertex AI

### 7.4 Timeline

| Date | Milestone |
|---|---|
| Sep 2025 | Private Preview |
| Nov 2025 (Ignite) | Public Preview |
| Mar 2026 (RSA) | General Availability |

## 8. AI Model Supply Chain Security

### 8.1 Challenges

- Hugging Face hosts over 1.5M models
- AI models can embed malicious payloads, vulnerabilities, backdoors, and credentials
- Traditional scanners do not support AI model formats

### 8.2 Secure AI Models with Defender

**Build Secure:** Scan models via CLI and CI/CD pipeline integration

**Start Secure:** Scan containers, model registries, and workspaces

**Stay Secure:** Scan models in containers across different cloud environments

**Scanning Modules:** Malware, vulnerabilities, backdoors, credentials

**Supported Model Types:** PyTorch, TensorFlow, Dill, Pickle, Numpy, Joblib, Keras

## 9. OWASP Coverage and Feature Mapping

### 9.1 OWASP Top 10 for LLM Applications 2025 Coverage

| OWASP Item | Defender CSPM | Defender for AI | Azure AI Content Safety |
|---|---|---|---|
| LLM01: Prompt Injection | Recommendations | Threat Detection | - |
| LLM02: Sensitive Info Disclosure | Recommendations, Attack paths | Threat Detection | - |
| LLM03: Supply Chain | Recommendations, Attack paths | Threat Detection | - |
| LLM04: Data and Model Poisoning | Attack paths | Threat Detection | - |
| LLM05: Improper Output Handling | Recommendations | Threat Detection | - |
| LLM06: Excessive Agency | Recommendations | Threat Detection | - |
| LLM07: System Prompt Leakage | Recommendations | Threat Detection | - |
| LLM08: Vector and Embedding Weaknesses | - | - | - |
| LLM09: Misinformation | - | - | Yes |
| LLM10: Unbounded Consumption | - | Threat Detection | - |

## 10. Roadmap

### 10.1 AI Security Posture Management

| Capability | Timeline |
|---|---|
| Security Posture for AI Apps in Azure (GA), AWS (GA), GCP (PP) | May 2025 |
| Security Posture for AI Models in Azure, AWS & GCP PP | Jan 2026 |
| Security Posture for Azure AI Foundry AI Agents PP | Nov 2025 (Ignite) |
| Security Posture for Copilot Studio AI Agents PP | Nov 2025 (stretch) |
| Security Posture for GCP AI Apps GA | Nov 2025 (Ignite) |

### 10.2 Threat Detection

| Capability | Timeline |
|---|---|
| Threat Detection for AI Apps in Azure (GA) | May 2025 |
| Threat Detection for Azure AI Foundry AI Agents PP | Jan 2026 |
| Threat Detection for Copilot Studio AI Agents PP | TBD |

## 11. References

- Alerts for AI services: https://learn.microsoft.com/en-us/azure/defender-for-cloud/alerts-ai-workloads
- Azure AI Content Safety Harm Categories: Harm categories in Azure AI Content Safety - Azure AI services | Microsoft Learn
- Source Presentation: GBB Academy - MDC Presentations_CB.pptx
