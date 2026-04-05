---
title: "Azure AI Containers Pitch Deck"
description: "Overview of Azure AI container capabilities for deploying AI services in connected and disconnected environments, covering supported models, deployment options, pricing, and security considerations."
author: "Paula Silva"
date: "2026-03-20"
version: "1.0.0"
status: "active"
tags: ["azure-ai", "containers", "disconnected-containers", "edge-computing", "ai-services", "speech", "translator", "content-safety"]
source: "../../sources/references/Azure AI Containers Pitch Deck.PPTX"
artifact_type: "presentation-transcript"
client: "Grupo SURA"
---

# Azure AI Containers Pitch Deck

> Overview of Azure AI container capabilities enabling deployment of AI task-specific models in connected and disconnected environments, addressing data privacy, low-latency, and compliance requirements.

## Change Log

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0.0 | 2026-03-20 | Paula Silva | Initial structured version from presentation transcript |

## Table of Contents

- [1. Azure AI Platform Overview](#1-azure-ai-platform-overview)
- [2. AI Task-Specific Models and Capabilities](#2-ai-task-specific-models-and-capabilities)
- [3. Customer Pain Points](#3-customer-pain-points)
- [4. Container Capabilities and Benefits](#4-container-capabilities-and-benefits)
- [5. Container Environment Options](#5-container-environment-options)
- [6. Models Available in Containers](#6-models-available-in-containers)
- [7. Container Management and Security](#7-container-management-and-security)
- [8. Deployment Considerations](#8-deployment-considerations)
- [9. Purchasing and Deploying Containers](#9-purchasing-and-deploying-containers)
- [10. Key Links and Resources](#10-key-links-and-resources)
- [References](#references)

## 1. Azure AI Platform Overview

Azure AI Containers extend the capabilities of the broader Azure AI platform, which includes:

- Azure AI Content Safety
- Azure AI Search
- Azure AI Agent Service
- Azure OpenAI Service
- Azure Machine Learning
- Azure AI Foundry

## 2. AI Task-Specific Models and Capabilities

Azure AI provides task-specific models across multiple domains:

| Domain | Capabilities | Purpose |
|--------|-------------|---------|
| **Speech** | Speech to text, Text to speech, Custom Neural Voice, Speech Translation, Speaker Diarization, Language Identification | Enable every device to hear and speak |
| **Translator** | Text translation, Document translation, Microsoft Translator Pro (preview), Embedded translation | Understand any language |
| **Language** | Summarization, Entity extraction (PII/PHI), Conversational AI, Text analytics, Sentiment mining | Extract information and process intents |
| **Content Understanding** | Document Intelligence, Image analysis, Video analysis, Audio analysis, Facial recognition | Understand multimodal contents |
| **Responsible AI** | Content safety filters, Safety evaluations | Ensure AI use remains safe |

**Availability tiers:** Microsoft Public Cloud, Microsoft Government Cloud, Regulatory Compliance, Connected Containers, Disconnected Containers.

## 3. Customer Pain Points

- **Data security and privacy concerns:** Unable to upload all audio/text data to the cloud
- **Low bandwidth or intermittent connectivity:** Environments where consistent cloud access is not available

## 4. Container Capabilities and Benefits

| Capability | Description |
|-----------|-------------|
| Immutable infrastructure | Adapt to changes and avoid configuration drift |
| Control over model updates | Flexible versioning and control over when to deploy in your environments |
| Portable architecture | Create portable app architecture to deploy on Azure, on-prem, and edge endpoints |
| High throughput, Low latency | Run apps physically close to data and you control the throughput |
| Scalability | Build your own apps on a scalable cluster foundation based on your business requirements |
| Control over data | Choose where data is processed with drive data, management, identity, and security consistency |

## 5. Container Environment Options

### 5.1 Connected Containers

- Pay-as-you-go consumption model where only billing data is sent to the cloud
- Designed for specific security and data governance requirements where billing can be sent

### 5.2 Disconnected Containers

- Pay up front for a year's worth of consumption with no data sent to the cloud
- Designed for environments with no cloud connectivity

## 6. Models Available in Containers

| Service | Connected Container | Disconnected Container |
|---------|-------------------|----------------------|
| **Speech** | Speech to Text, Text to Speech, Neural Speech to Text, Custom Text to Speech*, Speech Language Identification (Preview)*, Speaker Diarization* | Speech to Text, Text to Speech, Neural Speech to Text |
| **Translator** | Text Translation, Document Translation, Transliteration | Text Translation, Document Translation, Transliteration |
| **Language** | Language Detection, Key Phrase Extraction, Sentiment Analysis, PII Redaction, Summarization, CLU, NER, Custom NER*, Text Analytics for Health* | Language Detection, Key Phrase Extraction, Sentiment Analysis, PII Redaction, Summarization, CLU, NER |
| **Content Understanding** | Document Intelligence (includes OCR), Computer Vision OCR* | Document Intelligence (includes OCR) |
| **Responsible AI** | Content Safety (limited access preview) | -- |

*Available only in connected containers

## 7. Container Management and Security

### 7.1 Security Standards

- **Registry scan parity with Azure cloud:** All publicly released container images are scanned for vulnerabilities with the same tools and to the same standard as images deployed to Azure cloud
- **Automatic vulnerability alerts:** Detected vulnerabilities trigger alerts to service teams noting the impacted image and vulnerabilities to be patched
- **30-day SLA to patch:** Container images are patched within 30 days of the date that a patch to a known vulnerability is available
- **GA cloud capabilities in containers after 3+ months:** Feature releases to container images are most often built and released 3+ months after cloud features GA
- **Minimal base images:** Only base images needed to run apps and OS are used, without additional OS dependencies
- **No data retention:** Containers do not retain data; models are meant to receive input and return an output. Customer controls data storage, infrastructure, and network security policies

### 7.2 Deployment Cadence

- New capabilities deploy cloud first; container features deploy by customer demand
- New features released to containers based on customer demand
- Feature parity between cloud, connected, and disconnected containers is not guaranteed

## 8. Deployment Considerations

### 8.1 Cloud-Deployed (Microsoft Manages)

- No-trace policy
- Compliance certifications
- Authentication (AAD, MI, Keys)
- High scalability
- Latest machine translation models
- Hotfix pipeline
- Comprehensive features
- Custom models

### 8.2 Container-Deployed (Customer Manages)

- Customer defines and manages no-trace policy
- Customer manages compliance certifications
- Customer handles authentication and authorization
- Must provision capacity even for rarely used language models
- Must scale systems based on traffic
- Responsible for security scans and applying fixes
- Must update to latest models as and when available
- New feature availability lags
- New model release lags
- No hotfix pipeline
- Approval based on use case
- **Connected:** Billed based on shared metadata
- **Disconnected:** Billed based on commitment tiers

## 9. Purchasing and Deploying Containers

### 9.1 Pricing

- **Connected containers:** Billed as you use the service
- **Disconnected containers:** A year's worth of commitment purchased up-front
- **Proof-of-concepts:** Available for up to 3 months of usage, billed monthly

For pricing details, reach out to your account team.

### 9.2 Accessing Containers

1. Use the request form to gain access to disconnected containers
2. Purchase a commitment tier to use containers in disconnected environments
3. Create a new resource for one of the applicable Azure AI services
4. Enter the applicable information to create your resource (select Commitment tier disconnected containers as your pricing tier)
5. Review and create
6. Configure container for disconnected usage (see documentation page for specific directions for each container)

## 10. Key Links and Resources

### 10.1 Container Pricing

- [Azure AI Speech Pricing](https://azure.microsoft.com/pricing/details/cognitive-services/speech-services/)
- [Azure AI Language Pricing](https://azure.microsoft.com/pricing/details/cognitive-services/language-service/)
- [Azure AI Translator Pricing](https://azure.microsoft.com/pricing/details/cognitive-services/translator/)
- [Azure AI Content Safety Pricing](https://azure.microsoft.com/pricing/details/cognitive-services/content-safety/)
- [Azure AI Computer Vision Pricing](https://azure.microsoft.com/pricing/details/cognitive-services/computer-vision/)
- [Azure AI Document Intelligence Pricing](https://azure.microsoft.com/pricing/details/form-recognizer/)

### 10.2 Documentation

- [Azure Cognitive Services Containers Documentation](https://learn.microsoft.com/azure/cognitive-services/cognitive-services-container-support)
- [Containers FAQ](https://learn.microsoft.com/azure/cognitive-services/containers/container-faq)

### 10.3 Contact

Email: azureaicontainersengage@service.microsoft.com

## References

1. Azure AI Containers Pitch Deck (Microsoft Internal)
2. Azure Cognitive Services Container Documentation - Microsoft Learn
3. Azure AI Services Pricing Pages - Microsoft Azure
