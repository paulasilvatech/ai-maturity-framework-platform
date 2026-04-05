# 🎯 Pipeline Insights Generation Prompt (v5.1)

> **Use this prompt in Claude Desktop with Project Knowledge loaded**
> All skills (ms-xlsx-creator, ms-data-analyzer) must be attached

---

## PROMPT START

```
I need you to generate the 4 Pipeline Insights Workbooks following PROJECT_INSTRUCTIONS.md v5.1 exactly.

## ⚠️ MANDATORY EXECUTION RULES (CONFIRM BEFORE PROCEEDING)

Before generating, confirm you understand these NON-NEGOTIABLE rules:

1. ✅ **19 SHEETS** per workbook (never 18) - Dashboard is sheet #2
2. ✅ **7 STRATEGIES** S1-S7 (never 6) - all with defined colors
3. ✅ **MCSA** nomenclature (never "Hispanic LATAM")
4. ✅ **GAP ANALYSIS** columns in Top_Master (v5.1 requirement)
5. ✅ **ACCELERATOR GOLDEN PATHS** mapped to strategies
6. ✅ **STRATEGY COMPLEMENTARITY** - strategies are complementary, not exclusive

Reply with: "CONFIRMED: I will follow all 6 mandatory rules for v5.1 generation"

---

## GENERATION SEQUENCE

### Step 1: Load Data_Master
Load the consolidated RAW data from `excel_data_sources/ai_maturity_raw_v4.xlsx`

### Step 2: Apply Filters
For each workbook, apply the correct filters:

| Workbook | Region Filter | Segment Filter | Account Limit |
|----------|---------------|----------------|---------------|
| Brazil_Strategic_Upper_Major | `LATAM_Region = "Brazil"` | Strategic + Upper Major | 250 |
| Brazil_Major_Growth_Digital_Native | `LATAM_Region = "Brazil"` | Major Growth + Digital Native | 100 |
| MCSA_Strategic_Upper_Major | `LATAM_Region = "MCSA"` | Strategic + Upper Major | 100 |
| MCSA_Major_Growth_Digital_Native | `LATAM_Region = "MCSA"` | Major Growth + Digital Native | 100 |

**IMPORTANT:** Exclude foreign subsidiaries (`Is_Foreign_Subsidiary = "N"`)

### Step 3: Generate 19 Sheets per Workbook

For each workbook, generate these sheets in order:

| # | Sheet Name | Purpose |
|---|------------|---------|
| 1 | Instructions | Workbook guide, S1-S7 definitions, legend, contacts |
| 2 | **Dashboard** | KPI cards, S1-S7 distribution chart, Top 10 accounts |
| 3 | Top_Master | All accounts with Gap Analysis columns (v5.1) |
| 4 | Strategy_Matrix | S1-S7 scores per account |
| 5 | Maturity_Levels | P1/P2/P3 current, target, gap |
| 6 | TShirt_Sizing | T-Shirt 1 (AI Maturity) + T-Shirt 2 (Three Horizons) |
| 7 | Value_Chains | 9-step value chains per strategy |
| 8 | 6Quarter_Pipeline | Q3 FY26 through Q4 FY27 projections |
| 9 | Opportunities | CRM-ready opportunity records |
| 10 | ADO_Migration | S1 candidates - ADO to GitHub |
| 11 | Foundry_Integration | S2 AI Foundry + SRE Agent |
| 12 | Copilot_Analysis | S5 GHCP expansion analysis |
| 13 | Security_Integration | S7 GHAS + Defender + Purview gaps |
| 14 | Platform_Modern | S3 AKS/ARO modernization |
| 15 | Agentic_Maturity | S6 PRU and agent adoption |
| 16 | Config_Strategies | S1-S7 reference definitions |
| 17 | Pricing_Reference | Product SKU pricing |
| 18 | Session_Tracker | 6-session discovery tracking |
| 19 | Data_Validation | Quality checks and validation flags |

### Step 4: Add Gap Analysis (v5.1 Critical)

In the **Top_Master** sheet, add these Gap Analysis columns:

| Column | Formula Logic |
|--------|---------------|
| `Gap_GHAS_Defender` | IF(GHAS_Enabled AND NOT Defender_CSPM) → "MISSING_DEFENDER"<br>IF(Defender_CSPM AND NOT GHAS_Enabled) → "MISSING_GHAS"<br>ELSE → "INTEGRATED" |
| `Gap_Foundry_Purview` | IF(Foundry_ACR>0 AND Purview_ACR=0) → "MISSING_PURVIEW"<br>ELSE → "OK" |
| `Gap_Foundry_ContentSafety` | IF(Foundry_ACR>0 AND Content_Safety="N") → "MISSING_SAFETY"<br>ELSE → "OK" |
| `Gap_AKS_IDP` | IF(AKS_ACR>0 AND RHDH_Level="None") → "MISSING_IDP"<br>ELSE → "OK" |
| `Gap_GitHub_Foundry` | IF(GHE_Seats>0 AND Foundry_ACR=0) → "MISSING_FOUNDRY"<br>ELSE → "OK" |
| `Gap_Copilot_Agent` | IF(GHCP_Seats>0 AND PRU<20) → "LOW_PRU"<br>ELSE → "OK" |
| `Gap_ADO_GHAS` | IF(ADO_Seats>100 AND GHAS="N" AND GHAzDO>0) → "ADO_MIGRATION_CANDIDATE"<br>ELSE → "OK" |
| `Total_Gaps` | Count of non-OK/non-INTEGRATED gaps |
| `Primary_Motion` | MIGRATE/MODERNIZE/EXPAND/LAND/SECURE based on gaps |
| `Accelerator_Paths` | Comma-separated recommended golden paths |
| `Next_Best_Action` | Single most impactful next step |

### Step 5: Apply Formatting

Use ms-xlsx-creator skill for:
- **S1-S7 Strategy Colors**: Green, Purple, Yellow, Blue, Red, Orange, Black
- **Gap Conditional Formatting**: Green=OK, Red=MISSING_*, Yellow=LOW_PRU
- **KPI Cards** on Dashboard with trend indicators
- **Excel Tables** on all data sheets
- **Freeze Panes** on row 1

---

## 7 STRATEGIES REFERENCE (S1-S7)

| ID | Name | Color | Trigger | Primary Products |
|----|------|-------|---------|------------------|
| **S1** | GitHub Platform Adoption | 🟢 #107C10 | ADO-centric, GHAzDO active | GHE, GHAS, Actions |
| **S2** | Foundry + SRE Agent | 🟣 #881798 | AI Foundry active | Foundry, SRE Agent |
| **S3** | App Modernization | 🟡 #FFB900 | High ModernizeApps score | AKS, ARO, RHDH |
| **S4** | AI Apps Development | 🔵 #0078D4 | Foundry + AKS progress | AI Apps, Foundry |
| **S5** | GHCP Expansion | 🔴 #D13438 | <70% penetration | Copilot, PRU |
| **S6** | Agentic Activation | 🟠 #F46A25 | Ready for agents | Agent Mode, Coding Agent |
| **S7** | Security & Governance | ⚫ #333333 | GHAS/Defender gap, Purview gap | GHAS, Defender, Purview |

---

## ACCELERATOR GOLDEN PATHS (for T-Shirt 1 + T-Shirt 2 accounts)

| Golden Path | Strategies | Horizon |
|-------------|------------|---------|
| `ado-to-github-migration` | S1, S5, S7 | H1 |
| `copilot-enterprise-rollout` | S5, S6 | H1 |
| `ghas-deployment` | S7 | H1 |
| `security-integration` | S7 | H1→H2 |
| `platform-engineering` | S3 | H2 |
| `ai-apps-on-aks` | S2, S4 | H2→H3 |
| `observability-stack` | S2 | H2 |
| `agentic-devops` | S2, S6 | H3 |
| `ai-governance` | S2, S4 | H3 |
| `multi-agent-platform` | S6 | H3 |

---

## T-SHIRT SIZING CRITERIA (TShirt_Sizing Sheet)

### T-Shirt 1: AI Maturity (Agentic DevOps & AI SDLC)

| Size | Developers | Apps | Copilot Seats | GHAS Coverage | PRU/1k Seats |
|------|------------|------|---------------|---------------|--------------|
| **S** | ≤ 200 | ≤ 50 | < 100 | < 25% | < 20 |
| **M** | 201-800 | 51-200 | 100-400 | 25-60% | 20-100 |
| **L** | 801-2,000 | 201-500 | 401-1,200 | 60-85% | 100-200 |
| **XL** | > 2,000 | > 500 | > 1,200 | > 85% | > 200 |

**Formula:**
```excel
=IF(Total_Developers>2000,"XL",IF(Total_Developers>800,"L",IF(Total_Developers>200,"M","S")))
```

### T-Shirt 2: Three Horizons Platform (H1/H2/H3)

| Size | Apps to Migrate | Clusters | Teams | AI Apps Target | ModernizeApps Score |
|------|-----------------|----------|-------|----------------|---------------------|
| **S** (H1) | ≤ 20 | ≤ 2 | ≤ 5 | ≤ 5 | < 40 |
| **M** (H1→H2) | 21-80 | 3-6 | 6-15 | 6-15 | 40-70 |
| **L** (H2→H3) | 81-200 | 7-12 | 16-30 | 16-30 | 70-85 |
| **XL** (H3) | > 200 | > 12 | > 30 | > 30 | > 85 |

**Formula:**
```excel
=IF(AND(Apps_to_Migrate>200,ModernizeApps_Score>85),"XL",IF(AND(Apps_to_Migrate>80,ModernizeApps_Score>70),"L",IF(AND(Apps_to_Migrate>20,ModernizeApps_Score>40),"M","S")))
```

---

## OUTPUT FILES

Generate these 4 Excel workbooks:

1. `Brazil_Strategic_Upper_Major_Insights_v5.1.xlsx` (250 accounts, 19 sheets)
2. `Brazil_Major_Growth_Digital_Native_Insights_v5.1.xlsx` (100 accounts, 19 sheets)
3. `MCSA_Strategic_Upper_Major_Insights_v5.1.xlsx` (100 accounts, 19 sheets)
4. `MCSA_Major_Growth_Digital_Native_Insights_v5.1.xlsx` (100 accounts, 19 sheets)

---

## VALIDATION CHECKLIST (Per Workbook)

Before completing, validate:

- [ ] 19 sheets exactly (not 18)
- [ ] Dashboard is sheet #2 (after Instructions)
- [ ] All 7 strategies (S1-S7) scored per account
- [ ] Gap Analysis columns present in Top_Master (11 columns)
- [ ] TShirt1_Size and TShirt2_Size in Top_Master
- [ ] Primary_Motion and Accelerator_Paths populated
- [ ] Foreign subsidiaries excluded
- [ ] MCSA nomenclature used (not "Hispanic LATAM")
- [ ] S1-S7 colors applied correctly
- [ ] Excel Tables on all data sheets
- [ ] Document properties set (title, author, keywords)

---

## START GENERATION

Please confirm the rules and begin generating the first workbook: **Brazil_Strategic_Upper_Major_Insights_v5.1.xlsx**

After completion, I will request the remaining 3 workbooks.
```

---

## PROMPT END

---

## 📋 Usage Instructions

1. Open **Claude Desktop** with your AI Maturity Tracker project
2. Ensure **Project Knowledge** includes:
   - PROJECT_INSTRUCTIONS.md (v5.1)
   - PIPELINE_INSIGHTS_WORKBOOKS_STRUCTURE.md
   - Data_Master source file
3. Attach the **skills** (ms-xlsx-creator.zip, ms-data-analyzer.zip)
4. Paste the prompt above
5. Wait for Claude to confirm the 6 mandatory rules
6. Claude will generate each workbook sequentially

---

## 🔄 Follow-up Prompts

After the first workbook is complete, use these to continue:

### Workbook 2:
```
Now generate: Brazil_Major_Growth_Digital_Native_Insights_v5.1.xlsx
Apply filter: LATAM_Region = "Brazil", Segment = Major Growth + Digital Native
Limit: 100 accounts
Follow the same 19-sheet structure and Gap Analysis requirements.
```

### Workbook 3:
```
Now generate: MCSA_Strategic_Upper_Major_Insights_v5.1.xlsx
Apply filter: LATAM_Region = "MCSA", Segment = Strategic + Upper Major
Limit: 100 accounts
Follow the same 19-sheet structure and Gap Analysis requirements.
```

### Workbook 4:
```
Now generate: MCSA_Major_Growth_Digital_Native_Insights_v5.1.xlsx
Apply filter: LATAM_Region = "MCSA", Segment = Major Growth + Digital Native
Limit: 100 accounts
Follow the same 19-sheet structure and Gap Analysis requirements.
```

---

**Version:** 5.1  
**Created:** December 2025  
**Author:** paulasilva@microsoft.com
