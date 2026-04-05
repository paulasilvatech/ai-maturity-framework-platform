from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.enum.text import PP_ALIGN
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


def generate_pptx(payload) -> bytes:
    t = load_translations(payload.language)
    prs = Presentation()

    # Title slide
    slide = prs.slides.add_slide(prs.slide_layouts[0])
    slide.shapes.title.text = t["executive_summary_title"]
    slide.placeholders[1].text = f'{payload.customer_name}\n{t["overall_score_label"]}: {payload.overall_score:.2f} ({payload.overall_level})'

    # Pillar scores slide
    slide = prs.slides.add_slide(prs.slide_layouts[1])
    slide.shapes.title.text = t["pillar_score_label"]
    body = slide.placeholders[1].text_frame
    for pillar in payload.pillar_scores:
        p = body.add_paragraph()
        p.text = f'{t["pillar_label"]} {pillar.pillar}: {pillar.pillar_name} — {pillar.overall_score:.2f} ({pillar.maturity_level})'
        p.font.size = Pt(14)

    # Gaps slide
    if payload.gaps:
        slide = prs.slides.add_slide(prs.slide_layouts[1])
        slide.shapes.title.text = t["top_gaps_title"]
        body = slide.placeholders[1].text_frame
        for gap in payload.gaps[:5]:
            p = body.add_paragraph()
            p.text = f'[{gap.priority}] {gap.capability_name}: {gap.current_score:.1f} → {gap.target_level}'
            p.font.size = Pt(12)

    buffer = io.BytesIO()
    prs.save(buffer)
    return buffer.getvalue()
