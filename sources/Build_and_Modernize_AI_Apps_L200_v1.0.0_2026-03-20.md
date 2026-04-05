---
title: "Build and Modernize AI Apps - L200"
description: "Comprehensive L200 guide for building and modernizing intelligent apps on Azure, covering AI app use cases, application modernization strategies, platform services, developer tools, data platforms, and operational best practices."
author: "Paula Silva"
date: "2026-03-20"
version: "1.0.0"
status: "active"
tags:
  - Azure
  - Intelligent Apps
  - App Modernization
  - Azure AI Foundry
  - Azure Kubernetes Service
  - Azure App Service
  - Cosmos DB
  - GitHub
  - Developer Tools
  - Grupo SURA
---

# Build and Modernize AI Apps - L200

> This document provides a comprehensive L200-level guide for building and modernizing intelligent applications on Azure, covering intelligent app use cases aligned to business outcomes, application and data estate modernization strategies, and platform operations for enterprise-grade AI app deployment.

## Change Log

| Version | Date       | Author       | Changes         |
|---------|------------|--------------|-----------------|
| 1.0.0   | 2026-03-20 | Paula Silva  | Initial version |

## Table of Contents

- [1. The Intelligent Apps Opportunity](#1-the-intelligent-apps-opportunity)
- [2. Azure AI Application Platform](#2-azure-ai-application-platform)
- [3. AI Model Catalog](#3-ai-model-catalog)
- [4. Intelligent App Use Cases](#4-intelligent-app-use-cases)
- [5. Customer Stories](#5-customer-stories)
- [6. Application Modernization](#6-application-modernization)
- [7. Platform Operations](#7-platform-operations)
- [8. Security and Governance](#8-security-and-governance)
- [9. Getting Started](#9-getting-started)
- [10. Azure Service Appendix](#10-azure-service-appendix)
- [11. References](#11-references)

## 1. The Intelligent Apps Opportunity

### 1.1 Market Context

- **1 Billion** new logical apps forecasted to be created by 2028 (IDC)
- **80%** of enterprises will have used generative AI APIs or deployed GenAI-enabled applications by 2026 (Gartner)
- **89%** of enterprises accelerating or maintaining application modernization investments (Forrester)

### 1.2 Generative AI Makes Apps Truly Intelligent

**Intelligent Apps:**
- Natural language interaction
- Data-driven, personalized experiences that improve over time
- Quickly deliver new features

**Built on Modern Apps:**
- Modern app development principles
- Microservices-based architecture
- Rapid innovation with CI/CD

### 1.3 Challenges

- Shortage of skilled developers
- Legacy app and data architectures
- Long release cycles
- Growing security threats
- Aligning use cases to business outcomes

### 1.4 Azure Business Impact

- **50%** less time developing new applications (IDC)
- **1.5 months** faster to market for new apps (Forrester)
- **150%** increase in work output due to Azure AI (Forrester)

## 2. Azure AI Application Platform

### 2.1 Comprehensive Capabilities

- End-to-end security across the application cycle
- Earlier access to AI innovation and broadest selection of AI models
- Any developer, any app, any architecture and language
- Intelligent app use cases based on customer engagements
- Extensibility and open ecosystem with partners
- Unmatched performance and resilience for databases

### 2.2 Integrated Platform Components

| Layer | Services |
|---|---|
| Developer Services | Visual Studio, GitHub |
| AI Platform | Azure AI Foundry |
| Container Services | AKS, Azure Container Apps |
| PaaS | Azure App Service |
| Serverless | Azure Functions |
| API and Integration | Azure API Management |
| Data Platform | Azure SQL, Cosmos DB, PostgreSQL, MySQL, Fabric, Databricks |
| Operations | Platform engineering and AI-assisted operations |

### 2.3 Developer Tools

Microsoft provides the most comprehensive development platform:
- **66%** decrease in time to market
- **30%** increase in developer productivity
- **92%** reduction in time to remediate

Sources: Forrester TEI of GitHub Enterprise Cloud and Advanced Security; TEI of Microsoft Developer Tools and Cloud Services

### 2.4 Application Services

| Service | Key Value |
|---|---|
| Azure Kubernetes Service | Managed Kubernetes, DevSecOps, enterprise security |
| Azure App Service | PaaS for web apps and APIs, auto-scale, managed runtimes |
| Azure Container Apps | Developer-first serverless containers |
| Azure API Management | Full cycle API management with GenAI gateway |

Impact: 50% faster time to market, 65% improved stability, 70% legacy cost savings, 70% decreased overhead

### 2.5 Data Platform

- Azure SQL Database
- Azure Cosmos DB (preferred database for AI apps - Bloomberg survey: 26% top choice)
- Azure Database for PostgreSQL
- Azure Database for MySQL
- Microsoft Fabric / Azure Databricks
- SQL Server on Azure VMs
- Azure Managed Redis

## 3. AI Model Catalog

### 3.1 Azure AI Foundry Services

Azure AI Content Safety, Azure AI Search, Azure AI Agent Service, Azure OpenAI Service, Azure Machine Learning

### 3.2 Model Selection

Avoid model lock-in with flexible model selection, curated for enterprise:

| Category | Models |
|---|---|
| Flagship LLMs | GPT-4, Mistral Large, Llama 3 70B, Llama 405B, Command R/R+ |
| Small Language Models | Phi3, Mistral OSS, Llama3 8B, Ministral |
| Multi-modal | GPT-4o, Phi3-vision, DALL-E 3, Stability AI |
| Embedding | Ada, Cohere |
| Regional/Domain | Core42 JAIS (Arabic), Nixtla TimeGEN-1 (Timeseries) |
| Open Models | 100s from Hugging Face, Meta, Databricks, Snowflake, NVIDIA |

## 4. Intelligent App Use Cases

### 4.1 Personalize Customer Experiences

Leverage AI models to present personalized content, products, or services based on multimodal user inputs grounded on customer profiles.

**Key Considerations:**
- Conversational shopping interface
- Image search for products
- Product or service recommendations
- Multi-modal inputs integration
- Scale to meet variable user demand

### 4.2 Accelerate Content Delivery

Generate text or image content using generative AI. Automate web/mobile content creation, product descriptions, campaign assets.

**Key Considerations:**
- Integrate multiple data types
- Generative AI models for text and images
- Integration with marketing workflows

### 4.3 Transform Customer Service

Self-service chatbots, real-time recommendations to agents, post-call analysis, automated interaction summaries.

**Key Considerations:**
- Natural language processing for user queries
- Dynamic scalability
- Continuous innovation based on feedback

### 4.4 Optimize Employee Workflows

Organize unstructured data, conversational search, contextual information delivery, data summarization.

**Use Case Examples:** Employee chatbot (HR/benefits), Professional services assistance, Analytics and reporting, Contact center agent assistance

### 4.5 Transaction Processing

Automate data extraction, categorization, and validation from documents. Transform unstructured data into structured digital information.

**Use Case Examples:** Order processing, Banking payments, Airline reservations, Patient scheduling, Quality assurance

### 4.6 Fraud Detection and Anomaly Prevention

Real-time AI-based identification of patterns, anomalies, or suspicious activities.

**Use Case Examples:** Suspicious financial transactions, False chargebacks, Fraudulent insurance claims, Identity theft

### 4.7 Unlock Organizational Knowledge

Analyze conversations for trends, find information for insights, utilize in downstream processes.

**Use Case Examples:** Content summarization, Knowledge extraction, Trend and sentiment analysis, Automated report generation

### 4.8 Automate Document Processing

Classify, extract, summarize, and gain insights from documents using natural language prompts.

**Use Case Examples:** Tax forms processing, Clinician-patient documentation, Meeting summaries

## 5. Customer Stories

| Customer | Impact |
|---|---|
| ASOS | Conversational interface for personalizing customer experience with relevant products |
| JATO Dynamics | AI-driven content generator saves dealerships 32 hours/month |
| Air India | AI virtual assistant handles 97% of queries, saves millions in support costs |
| Medigold Health | Reports generated in ~15 seconds from clinician notes |
| H&R Block | AI/ML puts tax document data in the right places automatically |
| Kinectify | 43% more suspicious activities detected, 96% faster decisioning |
| Volvo Group | Advanced AI Document Intelligence capabilities for RPA |
| KPN | GenAI empowers agents to deliver best possible services |
| CarMax | 5,000 car page review summaries in months vs. estimated 11 years |
| Ally | Associates find forgotten information from calls via summaries |

## 6. Application Modernization

### 6.1 Why Modernize

- **61%** modernizing to infuse GenAI capabilities
- **51%** less time developing new features
- **46%** less time developing new applications

### 6.2 Modernization Strategies

| Strategy | Description | Business Outcome |
|---|---|---|
| Rehost to IaaS | Lift and shift with minimal change | Cloud adoption, standardization, foundational skills |
| Replatform to PaaS | Refactor for new business opportunities | Automated management, faster releases, improved efficiency |
| Rearchitect to Microservices | Adopt cloud-native capabilities | Faster innovation, easier new capability adoption, AI-ready |
| Rebuild with Cloud-Native | Optimize for cost, performance, security | Accelerate innovation, build faster, reduce operational cost |

### 6.3 Modernization Journey

1. **Assess** - App and data estate readiness (Azure Migrate, CAST Highlight, partner tools)
2. **Rationalize and Plan** - Align strategy with business outcomes
3. **Execute and Operationalize** - Build out clear modernization plan
4. **Innovate and Infuse AI** - Make apps intelligent
5. **Ongoing Modernization** - Continuous improvement

### 6.4 Technology-Specific Modernization

**Modernize .NET Applications:**
- Optimize costs with intelligent services
- Fully managed offerings for Windows and SQL
- Native Visual Studio integration
- Built-in security with Firewall and Application Gateway

**Modernize Java Applications:**
- Fully managed offerings for Spring Boot, Tomcat, Java EE/JBoss EAP
- Containerized Java on AKS with Oracle WebLogic, IBM WebSphere templates
- AI integration with LangChain4J, Spring AI, Semantic Kernel for Java

## 7. Platform Operations

### 7.1 Platform Requirements

- Developer productivity
- Operations at scale
- Observability
- Platform reliability
- Platform security
- Governance and cost optimization

### 7.2 Developer Experience

- **Automated Workflows:** CI/CD with GitHub Actions
- **Templates and Paved Paths:** Solution accelerators, everything-as-code
- **AI-Assisted Ops:** Microsoft Copilot in Azure for natural language troubleshooting

### 7.3 Monitoring and Observability

| Tool | Purpose |
|---|---|
| Azure Managed Grafana | Dashboards with built-in HA and Azure security |
| Azure Monitor | End-to-end observability including Prometheus-compatible monitoring |
| Application Insights | APM for live web applications |
| Log Analytics | Log queries, statistical analysis, visualization |

### 7.4 Reliability

- Availability Zones and Zonal Redundancy
- Azure Playwright Testing (cloud-hosted browser testing)
- Azure Load Testing (high-scale load generation)
- Azure Kubernetes Fleet Manager (multi-cluster orchestration)
- Azure Chaos Studio (resilience testing)
- Azure Backup (centralized backup configuration)

### 7.5 GenAI Gateway

Azure API Management provides GenAI gateway capabilities for enterprise-wide, federated access to manage and secure Azure OpenAI Service endpoints.

## 8. Security and Governance

### 8.1 Code to Cloud Security

**GitHub Advanced Security:**
- Automated code scanning (CodeQL)
- Private secret scanning
- Largest vulnerability database
- Automated security updates

**Defender for Cloud:**
- Detect malware and threats across apps, databases, and storage
- Understand risks in code, data, and identity
- Prevent misconfigurations by scanning IaC templates and container images

### 8.2 Responsible AI

- Azure AI Content Safety for content moderation
- Responsible AI Standard and Toolbox
- Built-in safety system with synchronous content filtering and asynchronous abuse monitoring

### 8.3 Cost Optimization and Governance

- AI-powered spend forecasting (Azure Cost Management)
- Budgets and cost allocation policies
- Azure Advisor for personalized recommendations
- Azure Policy for real-time compliance at scale

## 9. Getting Started

### 9.1 Steps to Drive Value

1. **Identify AI app use cases** aligned to business outcomes
2. **Assess your app landscape** with modernization strategy
3. **Leverage an integrated AI app platform** with scalable data services
4. **Optimize operations** with enterprise-grade best practices

### 9.2 Azure Innovate

Available at: aka.ms/AzureInnovateOffering
- Envisioning workshop
- Proof of concept
- Move to production

### 9.3 Resources

| Resource | Description |
|---|---|
| Microsoft Learn | Self-paced training and docs |
| Azure Innovate | Build and modernize AI Apps |
| Partners | Azure Specializations, Certified Apps/Data/AI partners |
| Microsoft Unified | Expert-led support services |
| AI application templates | Building blocks for developers |
| Free services | Free amounts of Azure AI, app, and data services |

## 10. Azure Service Appendix

### 10.1 Azure Kubernetes Service (AKS)

Fully managed Kubernetes from cloud to edge with fastest cluster provisioning, seamless DevSecOps, enterprise-grade security, and AKS Automatic.

### 10.2 Azure App Service

Fully managed PaaS for web apps, APIs, code, or containers with managed runtimes, auto-scale, deployment slots, and Microsoft Copilot diagnostics.

### 10.3 Azure API Management

Full cycle API management with unified hybrid/multi-cloud management, GenAI Gateway capabilities, and OWASP Top 10 API security protection.

### 10.4 Azure Functions

Serverless, event-driven apps with Flex Consumption auto scaling, 20+ event sources, and Durable Functions orchestration.

### 10.5 Azure Container Apps

Developer-first serverless containers with built-in Dapr, KEDA, and Envoy integration.

### 10.6 Azure Cosmos DB

Preferred database for AI apps, supporting development at any scale.

### 10.7 Azure Database for PostgreSQL

AI-ready for mission critical enterprise applications.

### 10.8 Azure SQL Database

Fast, flexible, secure modern app development for workloads big or small.

### 10.9 Azure SQL Managed Instance

Fully managed database as a service with built-in AI, 99.99% availability SLA, up to 93% less cost than competition.

## 11. References

- IDC: https://www.idc.com/getdoc.jsp?containerId=US51953724
- Gartner: Top Strategic Technology Trends for 2024
- Forrester: Unlock Competitive Advantage With Application Modernization (2024)
- Forrester: TEI of Microsoft Azure for Cloud-Native Applications PaaS (2023)
- Forrester: TEI of Microsoft Azure PaaS (2022)
- Forrester: TEI of Microsoft Azure AI (2024)
- Forrester: TEI of Microsoft Azure App Innovation (2024)
- Azure Innovate: https://aka.ms/AzureInnovateOffering
- Microsoft Unified: https://aka.ms/Enhanced-Solutions
- Designated Engineering: https://aka.ms/UnifiedForAzure
- Source Presentation: Build and Modernize AI Apps L200 Deck.pptx
