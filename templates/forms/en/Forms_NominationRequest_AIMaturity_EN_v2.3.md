---
title: "AI Maturity Assessment — Account Nomination Form"
description: "Internal nomination form for selecting strategic accounts for the AI Maturity Assessment engagement"
author: "Paula Silva"
date: "2026-02-04"
version: "2.3.0"
status: "approved"
tags: ["assessment", "nomination", "internal", "forms", "en"]
---

# AI Maturity Assessment — Account Nomination Form

> Nominate a strategic account for an exclusive AI Maturity Assessment engagement — a dedicated VIP experience consisting of 6 sessions over 12 hours.

## Change Log

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 2.3.0 | 2026-02-04 | Paula Silva | Updated field validation rules and branching logic |
| 2.0.0 | 2025-10-15 | Paula Silva | Initial nomination form |

## Table of Contents

- [1. Overview](#1-overview)
- [2. Form Fields](#2-form-fields)
- [3. Implementation Notes](#3-implementation-notes)

---

## 1. Overview

**Title:** AI Maturity Assessment — Account Nomination

**Description:** Nominate your strategic account for an exclusive AI Maturity Assessment engagement. This is a dedicated VIP experience for a single account, consisting of 6 sessions over 12 hours. All fields are required.

---

## 2. Form Fields

### 2.1 TPID

| Property | Value |
|----------|-------|
| **Type** | Short text |
| **Validation** | Required |
| **Placeholder** | Enter the account TPID |

### 2.2 Account Name

| Property | Value |
|----------|-------|
| **Type** | Short text |
| **Validation** | Required |
| **Placeholder** | Enter the account name |

### 2.3 Account Executive Alias

| Property | Value |
|----------|-------|
| **Type** | Short text |
| **Validation** | Required |
| **Placeholder** | e.g., johndoe |

### 2.4 Solution Specialist Alias

| Property | Value |
|----------|-------|
| **Type** | Short text |
| **Validation** | Required |
| **Placeholder** | e.g., janesmith |

### 2.5 Primary Client Contact — Name

| Property | Value |
|----------|-------|
| **Type** | Short text |
| **Validation** | Required |
| **Placeholder** | Contact full name |

### 2.6 Primary Client Contact — Title

| Property | Value |
|----------|-------|
| **Type** | Short text |
| **Validation** | Required |
| **Placeholder** | e.g., CTO, VP of Engineering |

### 2.7 Primary Client Contact — Email

| Property | Value |
|----------|-------|
| **Type** | Short text (email format) |
| **Validation** | Required, Email format |
| **Placeholder** | contact@company.com |

### 2.8 Number of Participants from the Account

| Property | Value |
|----------|-------|
| **Type** | Number |
| **Validation** | Required, Minimum 3 |
| **Placeholder** | How many people will participate (recommended: 3–8) |

### 2.9 Preferred Language

| Property | Value |
|----------|-------|
| **Type** | Choice (Radio buttons) |
| **Validation** | Required |
| **Option 1** | English |
| **Option 2** | Spanish |
| **Option 3** | Portuguese (Brazil) |

### 2.10 Account Industry / Segment

| Property | Value |
|----------|-------|
| **Type** | Choice (Dropdown) |
| **Validation** | Required |
| **Option 1** | Financial Services |
| **Option 2** | Healthcare |
| **Option 3** | Retail |
| **Option 4** | Manufacturing |
| **Option 5** | Technology |
| **Option 6** | Government |
| **Option 7** | Energy |
| **Option 8** | Other |

### 2.11 Why is this account a good fit for AI Maturity Assessment?

| Property | Value |
|----------|-------|
| **Type** | Long text |
| **Validation** | Required |
| **Placeholder** | Describe why this account would benefit from the AI Maturity Assessment (e.g., strategic importance, AI initiatives, transformation goals) |

### 2.12 Do you have an existing opportunity for this account?

| Property | Value |
|----------|-------|
| **Type** | Choice (Radio buttons) |
| **Validation** | Required |
| **Option 1** | Yes, I have an existing opportunity |
| **Option 2** | No, this will help create new pipeline |

### 2.13 Opportunity ID

> **Branching logic:** Show only if "Yes" is selected in question 2.12.

| Property | Value |
|----------|-------|
| **Type** | Short text |
| **Validation** | Required if "Yes" selected |
| **Placeholder** | Enter the Opportunity ID from MSX/CRM |

### 2.14 How will this assessment help create new pipeline?

> **Branching logic:** Show only if "No" is selected in question 2.12.

| Property | Value |
|----------|-------|
| **Type** | Long text |
| **Validation** | Required if "No" selected |
| **Placeholder** | Describe the potential opportunities this assessment could generate (GitHub Copilot licenses, Azure AI consumption, Platform Engineering services) |

---

## 3. Implementation Notes

- **Branching Logic:** Questions 2.13 and 2.14 use conditional logic based on the response to question 2.12.
- **All fields are REQUIRED** — no optional fields.
- **Email validation** must be enabled for email fields.
- **Number validation** with a minimum value of 3 for participant count.
- Add a **confirmation message** after submission thanking the nominator.
- The assessment consists of **6 sessions x 2 hours = 12 hours** total engagement.

---

*Software GBB Americas | AI Maturity Assessment Framework v2.3*
