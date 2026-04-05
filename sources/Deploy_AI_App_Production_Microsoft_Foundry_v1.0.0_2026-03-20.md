---
title: "Deploy Your AI App to Production Using Microsoft Foundry"
description: "Guide to deploying secure, extensible, and integrated AI applications in production using the Microsoft Foundry AI App Template, covering industry challenges, solution architecture, and getting started steps."
author: "Paula Silva"
date: "2026-03-20"
version: "1.0.0"
status: "active"
tags:
  - Microsoft Foundry
  - AI App Templates
  - Production Deployment
  - Azure
  - Virtual Network
  - Security
  - Enterprise Architecture
  - Grupo SURA
---

# Deploy Your AI App to Production Using Microsoft Foundry

> This document covers the AI App Template in Microsoft Foundry for deploying secure, extensible, and integrated environments to run AI applications in production, addressing industry challenges around AI project failure rates and scaling difficulties.

## Change Log

| Version | Date       | Author       | Changes         |
|---------|------------|--------------|-----------------|
| 1.0.0   | 2026-03-20 | Paula Silva  | Initial version |

## Table of Contents

- [1. Presentation Metadata](#1-presentation-metadata)
- [2. Industry Challenges](#2-industry-challenges)
- [3. Business Outcomes](#3-business-outcomes)
- [4. Solution Architecture](#4-solution-architecture)
- [5. Getting Started](#5-getting-started)
- [6. Next Steps and Resources](#6-next-steps-and-resources)
- [7. References](#7-references)

## 1. Presentation Metadata

| Field | Details |
|---|---|
| Title | Deploy your AI application in production |
| Summary | Introduces the AI template in Microsoft Foundry for rapid deployment of a secure, extensible and integrated environment to run AI applications in production |
| Audience | Customers looking to accelerate AI application time to production |
| Delivered by | ATU, STU, CSA, GBB |
| Content level | L100/L200 |
| Deck owners | Franck Goron, Daniel Poku, Mike Swantek |
| Version | 1.1 (June 2025) |

## 2. Industry Challenges

### 2.1 Key Statistics

- **High Failure Rates:** Only 54% of AI projects move to production; 88% of AI pilots fail to reach production
- **Scaling Difficulties:** 76% of decision makers report trouble scaling AI efforts
- **Skill Gaps:** Only 35% of tech practitioners believe their organizations have the necessary skills for complex AI projects
- **Extended Timelines:** Companies average 7+ months from pilot to production

### 2.2 Sources

1. Gartner Survey Reveals 80% of Executives Think Automation Can Be Applied to Any Business Decision
2. 88% of AI pilots fail to reach production (CIO)
3. Press Releases Archive - Digital Journal
4. New Research Highlights Obstacles Companies Are Facing In Using AI

## 3. Business Outcomes

### 3.1 Organization and Employee Benefits

- **Risk Containment:** Minimize architecture drift and cloud costs by building on proven, production-ready baselines
- **Potential Faster Time to Value:** Can help reduce time from proof of concept to deployment

## 4. Solution Architecture

### 4.1 AI App Templates in Microsoft Foundry

The template ecosystem includes:
- Observability in Foundry Control Plane
- Foundry IQ
- Foundry Tools
- Azure App Service
- Azure CosmosDB

### 4.2 The Production Template

While Proof of Concept (PoC) templates focus on agility and rapid validation, production environments address enterprise security, compliance, scalability, and ongoing maintenance. The "Deploy your AI Application in Production" template supports the creation of:

- **Azure Virtual Network** used to isolate resources from the Internet
- **Azure Bastion** and deployment of a Virtual Machine "jump box" to securely access the environment
- **Private endpoints and DNS Zones** to Azure services
- **Network Security Groups (NSGs)** with Zero-Trust policies
- **Optional services:** Foundry IQ, Azure Cosmos DB, APIM, Azure SQL, Azure App Services, Container Registry, and logging/monitoring

## 5. Getting Started

### 5.1 Access the Template

1. Access the template from the Microsoft Foundry portal
2. Open in GitHub for source code and customization

### 5.2 Video Demo

A video demo is available showing the full deployment process: "Deploy Your AI App in Production.mp4"

## 6. Next Steps and Resources

| Action | Link |
|---|---|
| Build with Microsoft Foundry | ai.azure.com |
| Download the Foundry SDK | aka.ms/AIFoundrySDK |
| Review documentation | aka.ms/Foundry Documentation |
| Take Foundry Learn Courses | aka.ms/CreateAgenticAISolutions |

## 7. References

- Microsoft Foundry Portal: https://ai.azure.com
- Foundry SDK: https://aka.ms/AIFoundrySDK
- Foundry Documentation: https://aka.ms/Foundry Documentation
- Foundry Learn Courses: https://aka.ms/CreateAgenticAISolutions
- Source Presentation: Deploy your AI App to Production using Microsoft Foundry.PPTX
