from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
import json
import os
import io

I18N_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "i18n")


def load_translations(language: str) -> dict:
    path = os.path.join(I18N_DIR, f"{language}.json")
    if not os.path.exists(path):
        path = os.path.join(I18N_DIR, "en.json")
    with open(path) as f:
        return json.load(f)


def generate_docx(payload) -> bytes:
    t = load_translations(payload.language)
    doc = Document()

    # Title
    title = doc.add_heading(t["report_title"], level=0)
    title.alignment = WD_ALIGN_PARAGRAPH.CENTER

    # Customer info
    doc.add_paragraph(f'{t["customer_label"]}: {payload.customer_name}')
    doc.add_paragraph(f'{t["engagement_label"]}: {payload.engagement_name}')
    doc.add_paragraph(f'{t["overall_score_label"]}: {payload.overall_score:.2f} ({payload.overall_level})')

    # Methodology
    doc.add_heading(t["methodology_title"], level=1)
    doc.add_paragraph(t["methodology_text"])

    # Pillar scores
    for pillar in payload.pillar_scores:
        doc.add_heading(f'{t["pillar_label"]} {pillar.pillar}: {pillar.pillar_name}', level=1)
        doc.add_paragraph(f'{t["pillar_score_label"]}: {pillar.overall_score:.2f} ({pillar.maturity_level})')

        table = doc.add_table(rows=1, cols=4)
        table.style = 'Light Grid Accent 1'
        hdr = table.rows[0].cells
        hdr[0].text = t["capability_header"]
        hdr[1].text = t["weight_header"]
        hdr[2].text = t["score_header"]
        hdr[3].text = t["level_header"]

        for cap in pillar.capabilities:
            row = table.add_row().cells
            row[0].text = cap.name
            row[1].text = str(cap.weight)
            row[2].text = f'{cap.score:.2f}'
            row[3].text = cap.level

    # Gap analysis
    if payload.gaps:
        doc.add_heading(t["gap_analysis_title"], level=1)
        table = doc.add_table(rows=1, cols=5)
        table.style = 'Light Grid Accent 1'
        hdr = table.rows[0].cells
        hdr[0].text = t["capability_header"]
        hdr[1].text = t["current_header"]
        hdr[2].text = t["target_header"]
        hdr[3].text = t["gap_header"]
        hdr[4].text = t["priority_header"]

        for gap in payload.gaps:
            row = table.add_row().cells
            row[0].text = gap.capability_name
            row[1].text = f'{gap.current_score:.2f}'
            row[2].text = str(gap.target_level)
            row[3].text = f'{gap.gap:.2f}'
            row[4].text = gap.priority

    # Footer
    doc.add_paragraph('')
    footer = doc.add_paragraph(f'{t["generated_by"]} | {t["confidential"]}')
    footer.alignment = WD_ALIGN_PARAGRAPH.CENTER

    buffer = io.BytesIO()
    doc.save(buffer)
    return buffer.getvalue()
