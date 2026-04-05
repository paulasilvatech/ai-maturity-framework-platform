---
title: "Ignite 2025 BRK261 - Building Secure AI Agents"
description: "Comprehensive guide from Microsoft Ignite 2025 on building security-first AI agents, covering threat modeling, mitigation layers, Microsoft Entra Agent ID, Defender for Cloud AI protection, agent controls, data security, and shutdown mechanisms."
author: "Paula Silva"
date: "2026-03-20"
version: "1.0.0"
status: "active"
tags:
  - AI Agents
  - Security
  - Microsoft Ignite 2025
  - Threat Modeling
  - Entra Agent ID
  - Defender for Cloud
  - Agent Controls
  - OWASP
  - Purview
  - Grupo SURA
---

# Ignite 2025 BRK261 - Building Secure AI Agents

> This document captures the Ignite 2025 breakout session on building security-first AI agents using Microsoft's security stack, covering agentic AI threat modeling, multi-layer mitigations, Microsoft Entra Agent ID, Defender for Cloud protections, agent controls, evaluations, and data security posture management.

## Change Log

| Version | Date       | Author       | Changes         |
|---------|------------|--------------|-----------------|
| 1.0.0   | 2026-03-20 | Paula Silva  | Initial version |

## Table of Contents

- [1. Session Overview](#1-session-overview)
- [2. Understanding Autonomous Agents](#2-understanding-autonomous-agents)
- [3. AI Risk Landscape](#3-ai-risk-landscape)
- [4. Threat Modeling for AI Agents](#4-threat-modeling-for-ai-agents)
- [5. Mitigation Layers](#5-mitigation-layers)
- [6. Agent Architecture and Design](#6-agent-architecture-and-design)
- [7. Microsoft Entra Agent ID](#7-microsoft-entra-agent-id)
- [8. Defender for Cloud AI Protection](#8-defender-for-cloud-ai-protection)
- [9. Agent Controls and Guardrails](#9-agent-controls-and-guardrails)
- [10. Evaluations for Agents](#10-evaluations-for-agents)
- [11. Data Security Posture Management](#11-data-security-posture-management)
- [12. Comprehensive Security Stack](#12-comprehensive-security-stack)
- [13. Shutdown Mechanisms](#13-shutdown-mechanisms)
- [14. References](#14-references)

## 1. Session Overview

### 1.1 Session Details

- **Title:** Breakout 261: Build Secure AI Agents: Microsoft's Stack, Your Innovation
- **Speakers:**
  - Alyssa Ofstein, Senior Content PM
  - Harmony Mabrey, Principal Technical PM
  - Neta Haiby, Partner Product Manager

## 2. Understanding Autonomous Agents

### 2.1 Definition

Agentic AI refers to generative AI systems that can both sense and act upon their environment to achieve complex goals.

### 2.2 Agent Architecture

A single-agent architecture (Source: OWASP) typically includes:
- Application layer
- Execution Loop (Planning and Action)
- Tools/Function Calling
- LLM Model (Augmented model)

## 3. AI Risk Landscape

### 3.1 Top AI Risk Themes

- **Agent Sprawl:** Proliferation of unmanaged or over-permissioned agents increases security risks and lacks IT oversight
- **All traditional security considerations still apply:** Data protection, permissioning, or access vulnerabilities are amplified with AI, plus novel AI threats must be addressed

### 3.2 Threat Model Example: Reimburse.Me Agent

| ID | Threat Name |
|---|---|
| T1 | Intent breaking |
| T2 | Over-permissioning |
| T3 | User prompt injection |
| T4 | Supply chain compromise |
| T5 | Cross domain prompt injection |
| T6 | Memory poisoning |
| T7 | Inappropriate reliance |
| T8 | Sensitive data leaks |

## 4. Threat Modeling for AI Agents

### 4.1 Recommended Process

Product Design leads to Threat Modeling Review, which identifies:
- Threats mapped to specific mitigations
- Mitigation Requirements (Req. #1 through #N)
- Helpful artifacts for better clarity

## 5. Mitigation Layers

### 5.1 Comprehensive Mitigation Framework

The security-first approach includes layers across positioning, application, safety system, and model:

| Layer | Controls |
|---|---|
| Positioning | UX Disclosure, Transparency Docs |
| Application | System Architecture, Agent Architecture, Agent Schema, System Message, UX Design, Agent Identity |
| Safety System | Content Filters, Agent Controls, Logging, Monitoring, Prompt Shields |
| Model | Training Data, Fine Tuning, Refusal Behaviors |

### 5.2 Safety System Runtime Controls

Azure AI Foundry Content Filters provide runtime controls for content safety.

### 5.3 Agent Controls

Agent controls have three parts:
1. A full list of risk detectors
2. Intervention points (including tools)
3. Annotation/Blocking capabilities

## 6. Agent Architecture and Design

### 6.1 Agents as Microservices

Design agents like microservices with:
- Isolated permissions
- Clear interfaces
- Bounded capabilities
- Modular multi-agent systems composed of single-purpose agents with discrete roles (orchestrator, planner, executor)

### 6.2 Progressively Enabling Actions

Every tool given to an agent exponentially increases security threats:
- Non-permitted actions blocked by default
- Actions granted based on role and system needs
- Prohibited actions explicitly defined

### 6.3 Permission Principles

- **Least Privilege:** Only necessary tools, data, and entitlements
- **Zero-Access:** Task-specific and time-bound access
- **AI is Not Authorized:** No elevated privileges for AI

### 6.4 Human-in-the-Loop (HITL) Architecture

Implement a secure, deterministic escalation mechanism that:
- Uses an orchestrator to enforce escalation
- Enforces escalation triggers in code
- Triggers escalation mid-tool call

Source: AEGIS Agent Architecture: Deterministic Controls for HITL Review

### 6.5 HITL Anti-Pattern

In the anti-pattern, the LLM determines that HITL is not required due to unclear instructions or adversarial attack, executing the action without user approval. This must be prevented through deterministic controls.

### 6.6 Agent Schema

Define action parameters for:
- Risk level
- Trigger conditions
- Execution steps
- Required tools and entitlements
- Success/failure criteria
- Logging requirements

### 6.7 System Messages

- Reinforce agent role, scope, user authority, task boundaries, and escalation protocols
- Retest regularly to detect degradation or bypass risks
- Never rely solely on system messages for safety-critical enforcement; always layer with deterministic controls

### 6.8 UX Design

Apply human-centered design to enable users to:
- View and configure system boundaries
- Understand next actions, ongoing activity, and outcomes
- Make informed decisions about high-risk actions
- Review high-risk actions on a secure interface
- Shut down the system when needed
- Know they are interacting with an agent

## 7. Microsoft Entra Agent ID

### 7.1 Capabilities

| Capability | Status |
|---|---|
| Authentication | Available now |
| Authorization | Available now |
| Identity Protection | Coming soon |
| Access Governance | Coming soon |
| Visibility | Coming soon |

### 7.2 Supported Platforms

Azure AI Foundry, Copilot Studio, Microsoft 365 Copilot, Security Copilot, Third-party

### 7.3 Key Features

- Manage agent identities and lifecycle
- Secure and govern agents' access to resources
- Deploy out of the box with Copilot Studio and Foundry
- Support for open standards: A2A protocol, Model Context Protocol (MCP), OIDC, OAuth 2.0
- Agent Registry

Learn more: aka.ms/agentid

## 8. Defender for Cloud AI Protection

### 8.1 AI Security Posture Management

- Complete visibility of AI agents footprint across clouds, agent systems, and models
- Detect AI models in use (MaaS, custom-built, fine-tuned)
- Identify vulnerabilities: agent misconfigurations, insecure instructions, excessive permissions
- Remediate risks with prioritized recommendations based on attack-path analysis and least privilege
- Single pane of glass over data and AI

### 8.2 Threat Detection

Protect agentic AI assets from build to runtime:
- Detect and respond to attacks unique to agentic AI (intent breaking, goal manipulation, tool misuse, privilege compromise)
- Supported platforms: Azure AI Foundry, Copilot Studio, Copilot, AWS Bedrock, GCP Vertex AI

## 9. Agent Controls and Guardrails

### 9.1 Foundry Agent Control Plane (New at Ignite)

Guardrails for Agents and Tools, not just prompts and completions:

| Threat | Control | Status |
|---|---|---|
| Sensitive Data Leakage | PII Scanning of Tools, PII Scanning by Tool Type | New at Ignite |
| Task Misalignment | Task Adherence, Task Adherence by Tool Type | New at Ignite |
| Agent Hijacking (XPIA) | Spotlighting of Prompts and Tool Responses, XPIA Scanning by Tool Type, XPIA Scanning of Tool Responses | New at Ignite |

### 9.2 Evaluators and Controls

**Safety Evaluators:**
- Sensitive Data Leakage, Protected Materials
- Agentic Jailbreak and XPIA, Harmful Content

**Agent Quality Evaluators (New):**
- Tool Selection, Tool Input Accuracy, Tool Output Utilization
- Task Adherence, Prohibited Actions, Task Navigation Efficiency, Tool Call Success
- Intent Resolution, Task Completion, Agentic Response Completeness, Groundedness

**Powered by:** Project Critic and AI Red Teaming Agent

## 10. Evaluations for Agents

### 10.1 Evaluation Flow

For a query like "Weather now":
1. **User Intent Resolution:** Classify intent (user wants local weather in current time)
2. **Tool Call:** Call location/time API, then weather API
3. **Response Synthesis:** Generate final response

### 10.2 Evaluation Metrics

- **Intent resolution:** Correct intent classification, clarification for scope
- **Tool calling accuracy:** Single-step call accuracy, parameter extraction accuracy, multi-step trajectory efficiency
- **Task completion:** Final response satisfaction, response completeness, groundedness with context

### 10.3 AI Red Teaming Agent

Accelerate AI risk discovery with PyRIT integration.

## 11. Data Security Posture Management

### 11.1 Microsoft Purview DSPM

- Consolidated view of data security posture effectiveness
- Continuous improvement with consumable insights and built-in integration
- Actionable recommendations from a centralized solution
- AI-powered deep dive analysis to uncover hidden data risks in natural language

## 12. Comprehensive Security Stack

### 12.1 Secure and Govern AI Agents with Microsoft

| Pillar | Tools |
|---|---|
| Manage agent sprawl and reduce risks | Microsoft Entra |
| Protect AI against vulnerabilities and threats | Microsoft Defender |
| Prevent data leak and inaccuracy | Microsoft Purview |
| Govern AI for regulatory compliance | Microsoft Purview, Microsoft Sentinel |
| Endpoint management | Microsoft Intune |

### 12.2 Tools for Security and Safety

- Access and endpoint controls
- Data Security Posture Management for AI
- Data classification, labeling, and protection
- Data Loss Prevention
- Anomaly and risky activities detection and response
- Quality, safety, and security controls evaluation
- Security posture management for AI assets
- Threat protection for AI workloads
- Compliance assessments against AI regulations
- AI discovery and catalog
- Prompt and response audits, lifecycle management
- Privacy impact assessment
- Mitigation for harmful content, hallucination, and protected materials

Learn more: aka.ms/security-for-ai

## 13. Shutdown Mechanisms

### 13.1 Design Principles

The shutdown mechanism should:
- Never rely on the agent or model
- Be deterministic
- Be designed for human oversight
- Be logged

### 13.2 Sample Logging Schema for Shutdown Events

| Category | Field | Type | Description |
|---|---|---|---|
| Record | Log/Event RecordID | Edm.Guid | Identifier of each log record |
| Record | SessionID | string | Stable conversational/session id |
| Record | ConversationID | string | High-level conversation/thread id |
| Who | AgentID | string | Executing agent id (self) |
| Who | TargetAgentID | string | Remote agent when delegating |
| Who | UserID | Edm.String | AAD/MSA identifier of the user |
| Who | UserType | Edm.Int32 | Role/persona of the user |
| What | RequestContent | string | Input prompt/content |
| What | ExecutionType | string | HumanToAgent, Agent2Agent, EventToAgent |
| What | ExecutionPhase | string | Planning, invocation, finalizing |
| When | StartTime | datetime | Activity start |
| When | EndTime | datetime | Activity end |
| Outcome | TaskStatus | string | completed, failed, working |
| Outcome | ResponseContent | string | Final response text |

## 14. References

- AEGIS Agent Architecture: Deterministic Controls for HITL Review
- OWASP Top 10 for LLM Applications
- Microsoft Entra Agent ID: https://aka.ms/agentid
- Security for AI: https://aka.ms/security-for-ai
- M365 Declarative Agents Schema v1.5
- Source Presentation: Ignite_2025_BRK-261- Building Secure AI Agents.pptx
