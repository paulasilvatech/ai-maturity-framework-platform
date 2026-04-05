---
title: "Process Multi-Modal Content Solution Accelerator"
description: "Overview of the Content Processing solution accelerator for extracting, transforming, analyzing, and validating unstructured multi-modal content into specified schemas with confidence scoring and user validation."
author: "Paula Silva"
date: "2026-03-20"
version: "1.0.0"
status: "active"
tags:
  - Content Processing
  - Multi-Modal
  - Azure Content Understanding
  - Azure OpenAI
  - Azure Cosmos DB
  - Azure Container Apps
  - Solution Accelerator
  - Data Extraction
  - Schema Mapping
client: "Grupo SURA"
---

# Process Multi-Modal Content Solution Accelerator

> A solution accelerator for extracting data and applying schemas across unstructured and multi-modal content, with confidence scoring and user validation enabling greater speed of data ingestion and improved accuracy.

## Change Log

| Version | Date       | Author       | Changes          |
|---------|------------|--------------|------------------|
| 1.0.0   | 2026-03-20 | Paula Silva  | Initial version  |

## Table of Contents

- [1. Overview](#1-overview)
- [2. Customer Challenges](#2-customer-challenges)
- [3. Key Features](#3-key-features)
- [4. Business Outcomes](#4-business-outcomes)
- [5. Scenario and Persona](#5-scenario-and-persona)
- [6. Architecture](#6-architecture)
- [7. Demo Walkthrough](#7-demo-walkthrough)
- [References](#references)

---

## 1. Overview

### 1.1 Solution Summary

| Field | Detail |
|-------|--------|
| Title | Content Processing Solution Accelerator |
| Summary | Extract, transform, analyze, and validate unstructured, multi-modal content into clearly specified schemas |
| Audience | Customers needing to extract, transform, analyze, and validate unstructured, multi-modal content into clearly specified schemas |
| Content Level | L200 |
| Deck Owner | Chad Brooks (chad.brooks@microsoft.com) |
| Version | November 2025 -- updated Microsoft Foundry version 2.0 |
| Delivered By | GBBs in Stage 3 of MCEM (Empower and Achieve) |

### 1.2 Technology Stack

- Azure Content Understanding in Foundry Tools
- Azure OpenAI in Foundry Models
- Azure Cosmos DB
- Azure Container Apps

---

## 2. Customer Challenges

### 2.1 Pain Points

| Challenge | Description |
|-----------|-------------|
| **Content ingestion** | Lack of a central processing pipeline for ingesting data from disparate systems prevents extraction and integration of complex data into usable schema |
| **Tracking mechanism** | Absence of a feedback mechanism for tracking pipeline performance metrics impedes the ability to identify issues and make informed decisions |
| **Schema administration** | Manually cleaning, cross-referencing, verifying, and editing large volumes of data while ensuring schema alignment leads to increased overhead and costs |
| **Data quality** | Insufficient data points in machine-to-machine processing pipelines can hinder AI accuracy, depleting confidence in data quality from ingestion to mapping |
| **Data confidence** | Lack of robust tools for human review and verification of processed content results in time-consuming manual processes prone to errors |

---

## 3. Key Features

### 3.1 Core Capabilities

| Feature | Description |
|---------|-------------|
| **Ingestion accessibility** | Quickly ingest various file types from different sources using a standard content modality to differentiate between content types and file types |
| **Track performance** | Receive rapid, up-to-date insights on pipeline performance, with each stage tracked and visualized for transparency, queue management, and document status |
| **Data transformation** | Enables schema setting and data transformation using a series of templates to collect, extract, and organize data efficiently |
| **Reliability and accuracy** | Evaluate AI reliability in extracted data by scoring schema mapping accuracy; flag data for review if value thresholds are not met |
| **Verify and annotate** | Ensures confidence in output by enabling human verification and manual validation through comments and edits when necessary |

---

## 4. Business Outcomes

### 4.1 Expected Results

| Outcome | Description |
|---------|-------------|
| **Automated data management** | Streamline data management to enable event-driven automation while standardizing data structure for a reusable experience, improving productivity at scale |
| **Enhanced data processing** | Efficiently extract key details, keywords, and entities to automatically map them to specified schemas, optimizing workflows and reducing manual effort |
| **Data confidence** | Systematic extraction and mapping elevate confidence in AI workflows by applying tolerance thresholds, ensuring quality results through scoring |
| **Verifiable approvals** | Human verification of processed content ensures reliability and precision of final output when thresholds are not met, fostering trust and guaranteeing consistency |

---

## 5. Scenario and Persona

### 5.1 Persona: Data Analyst

**Mia Steele** -- Data Analyst at a property insurance company

**Quote:** "I want an AI-driven solution that helps me manage data more efficiently. One that extracts, validates, and structures information efficiently by organizing with me to ensure accuracy and speed; allowing me to focus on high-impact analysis and strategic improvements."

### 5.2 Goals

- Improve handling of property insurance claims data to enhance efficiency and reporting accuracy
- Automate repetitive tasks to save time and reduce manual errors
- Ensure accurate and clean data for reporting and decision-making
- Educate internal users on how to access and interpret data independently

### 5.3 Challenges

- Manually reviewing and correcting insurance documents is time-consuming and prone to errors
- Manual data entry often requires extensive data cleaning, leading to inconsistencies
- Limited automation capabilities hinder ability to gain robust insights from available data

### 5.4 Scenario

A recent natural disaster has led to an influx of insurance claims coming into the pipeline. Mia is tasked with accurately validating ingested data from claims and invoices being processed through the system. Claims data includes various multi-modal content types, with details extracted and mapped to defined schemas such as policy plans, invoices, and insurance adjuster reports.

The AI flags potential discrepancies, such as missing policyholder details and outlier repair estimates. Mia cross-checks findings against historical claims data and regulatory guidelines. Collaborating with the compliance team, she verifies flagged issues and refines the dataset.

### 5.5 User Journey

1. **Content processing landing** -- Mia opens the app to process documents after receiving a Teams call about a natural disaster
2. **Schema selection** -- Selects the schema that closely resembles the batch content to process
3. **Content ingestion** -- Selects assets from different sources to begin the content processing pipeline
4. **Content processing** -- Follows each stage of processing in near real time based on the schema
5. **Validate content** -- Reviews and validates content for extraction quality and mapping accuracy
6. **Verify and annotate** -- Verifies content for correctness, removes duplicates, fills in gaps, and annotates edits

---

## 6. Architecture

### 6.1 Accelerator Architecture

The architecture includes the following flow:

1. Upload File
2. En(De)Queue via Storage Queue
3. Extract/Map via Microsoft Foundry
4. Monitor/Update Process
5. Task Results and Task History/Results

### 6.2 Technical Approach (5 Steps)

1. Ingest assets from external systems using event-driven API calls
2. Schema settings and data transformation parameters are defined using a series of templates
3. API calls include references to data such as the schema defined within the system and info pulled from the content file
4. Programmatically start processing, mapping, and scoring of ingested data passed from the API call
5. Evaluate accuracy of processing and flag data for review if value thresholds are not met; annotate and examine the JSON and source asset

### 6.3 Machine-to-Machine Capability Flow

Supports end-to-end automation from ingestion through schema mapping, scoring, and human verification.

---

## 7. Demo Walkthrough

### 7.1 Click-Through Demo Steps

1. **Landing page** -- Access the content processing application
2. **Schema selection** -- Choose the target schema
3. **Content ingestion** -- Upload and ingest content
4. **Content processing** -- Monitor processing progress
5. **Content scoring** -- Review confidence scores
6. **Extracted output** -- View extracted data
7. **Process steps** -- Review processing steps
8. **JSON edit** -- Edit JSON output as needed
9. **User comment** -- Add annotations and comments

---

## References

- GitHub Repository: [aka.ms/CSAGoldStandards/ContentProcessing](https://aka.ms/CSAGoldStandards/ContentProcessing)
- Source presentation: Process multi-modal content Processing Solution Accelerator Overview.PPTX
