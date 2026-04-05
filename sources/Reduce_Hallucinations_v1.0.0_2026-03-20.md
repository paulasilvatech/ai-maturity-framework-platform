---
title: "Reduce Hallucinations"
description: "Techniques to minimize hallucinations in Claude's outputs, ensuring accuracy and trustworthiness through grounding, citation, and verification strategies."
author: "Paula Silva"
date: "2026-03-20"
version: "1.0.0"
status: "active"
tags:
  - hallucinations
  - accuracy
  - prompt-engineering
  - verification
  - grounding
  - Grupo SURA
---

# Reduce Hallucinations

> This document provides strategies and techniques for minimizing hallucinations in Claude's responses, ensuring outputs are factually accurate, grounded in provided context, and trustworthy for enterprise decision-making at Grupo SURA.

## Change Log

| Version | Date       | Author       | Changes          |
|---------|------------|--------------|------------------|
| 1.0.0   | 2026-03-20 | Paula Silva  | Initial release  |

## Table of Contents

- [1. Introduction](#1-introduction)
- [2. Basic Hallucination Minimization Strategies](#2-basic-hallucination-minimization-strategies)
  - [2.1 Allow Claude to Say "I Don't Know"](#21-allow-claude-to-say-i-dont-know)
  - [2.2 Use Direct Quotes for Factual Grounding](#22-use-direct-quotes-for-factual-grounding)
  - [2.3 Verify with Citations](#23-verify-with-citations)
- [3. Advanced Techniques](#3-advanced-techniques)
  - [3.1 Chain-of-Thought Verification](#31-chain-of-thought-verification)
  - [3.2 Best-of-N Verification](#32-best-of-n-verification)
  - [3.3 Iterative Refinement](#33-iterative-refinement)
  - [3.4 External Knowledge Restriction](#34-external-knowledge-restriction)
- [4. References](#4-references)

## 1. Introduction

Even the most advanced language models, like Claude, can sometimes generate text that is factually incorrect or inconsistent with the given context. This phenomenon, known as "hallucination," can undermine the reliability of your AI-driven solutions. This guide explores techniques to minimize hallucinations and ensure Claude's outputs are accurate and trustworthy.

## 2. Basic Hallucination Minimization Strategies

### 2.1 Allow Claude to Say "I Don't Know"

Explicitly give Claude permission to admit uncertainty. This simple technique can drastically reduce false information.

**Example: Analyzing a merger & acquisition report**

| Role | Content |
| ---- | ------- |
| User | As our M&A advisor, analyze this report on the potential acquisition of AcmeCo by ExampleCorp.<br/><br/>\<report><br/>\{\{REPORT}}<br/>\</report><br/><br/>Focus on financial projections, integration risks, and regulatory hurdles. If you're unsure about any aspect or if the report lacks necessary information, say "I don't have enough information to confidently assess this." |

### 2.2 Use Direct Quotes for Factual Grounding

For tasks involving long documents (>20K tokens), ask Claude to extract word-for-word quotes first before performing its task. This grounds its responses in the actual text, reducing hallucinations.

**Example: Auditing a data privacy policy**

| Role | Content |
| ---- | ------- |
| User | As our Data Protection Officer, review this updated privacy policy for GDPR and CCPA compliance.<br/>\<br/>\{\{POLICY}}<br/>\</policy><br/><br/>1. Extract exact quotes from the policy that are most relevant to GDPR and CCPA compliance. If you can't find relevant quotes, state "No relevant quotes found."<br/><br/>2. Use the quotes to analyze the compliance of these policy sections, referencing the quotes by number. Only base your analysis on the extracted quotes. |

### 2.3 Verify with Citations

Make Claude's response auditable by having it cite quotes and sources for each of its claims. You can also have Claude verify each claim by finding a supporting quote after it generates a response. If it can't find a quote, it must retract the claim.

**Example: Drafting a press release on a product launch**

| Role | Content |
| ---- | ------- |
| User | Draft a press release for our new cybersecurity product, AcmeSecurity Pro, using only information from these product briefs and market reports.<br/>\<documents><br/>\{\{DOCUMENTS}}<br/>\</documents><br/><br/>After drafting, review each claim in your press release. For each claim, find a direct quote from the documents that supports it. If you can't find a supporting quote for a claim, remove that claim from the press release and mark where it was removed with empty [] brackets. |

## 3. Advanced Techniques

### 3.1 Chain-of-Thought Verification

Ask Claude to explain its reasoning step-by-step before giving a final answer. This can reveal faulty logic or assumptions.

### 3.2 Best-of-N Verification

Run Claude through the same prompt multiple times and compare the outputs. Inconsistencies across outputs could indicate hallucinations.

### 3.3 Iterative Refinement

Use Claude's outputs as inputs for follow-up prompts, asking it to verify or expand on previous statements. This can catch and correct inconsistencies.

### 3.4 External Knowledge Restriction

Explicitly instruct Claude to only use information from provided documents and not its general knowledge.

> **Note:** While these techniques significantly reduce hallucinations, they don't eliminate them entirely. Always validate critical information, especially for high-stakes decisions.

## 4. References

- Anthropic Documentation: Reduce Hallucinations - https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/reduce-hallucinations
- Anthropic Documentation: Prompt Engineering Overview - https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview
- Anthropic Documentation: Structured Outputs - https://docs.anthropic.com/en/docs/build-with-claude/structured-outputs
