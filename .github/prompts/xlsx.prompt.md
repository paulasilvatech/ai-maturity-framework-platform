---
description: "Generate a professional Microsoft Excel workbook (.xlsx) with dashboard, charts, connected tabs, conditional formatting, and KPI cards. USE FOR: create Excel, generate xlsx, build spreadsheet, dashboard Excel, KPI tracker, financial model, project tracker, assessment tracker."
agent: "Document Creator"
---

# Create Microsoft-Branded Excel Workbook

Generate a professional `.xlsx` workbook with a Dashboard tab, data tabs, charts, and Microsoft branding.

## Input

**Title:** {{title}}
**Type:** {{workbook_type}} (Project Tracker, KPI Dashboard, Financial Model, Assessment, Resource Tracker, Engagement Tracker, or custom)
**Audience:** {{audience}}
**Data brief:** {{data_brief}}
**Author:** {{author_name}}

## Instructions

1. Load the xlsx-creator skill for branding and formatting rules
2. Ensure openpyxl is installed (`pip install openpyxl`)
3. Plan the workbook: Dashboard + data tabs + charts
4. Generate a Python script that creates the complete workbook
5. Execute the script and deliver the `.xlsx` file
6. Validate against the quality checklist

## Rules

- Dashboard tab is always first with KPI cards and charts
- All tabs connected via cross-tab formulas
- Microsoft brand colors only (#0078D4, #F25022, #7FBA00, #00A4EF, #FFB900)
- Conditional formatting on all status and priority columns
- Data validation dropdowns for categorical fields
- Freeze panes and auto-filters on every data tab
- Never fabricate data — use user-provided data or label as "sample"
- Filename: `{Title}_v{version}_{YYYY-MM-DD}.xlsx`
- Save to `output/xlsx/`, archive previous to `output/xlsx/archive/`

## Output

A complete `.xlsx` workbook with:
1. Dashboard tab with KPI cards and charts
2. Data tabs with branded formatting and formulas
3. Conditional formatting and data validation
4. Print-ready layout (landscape, A4, headers/footers)
