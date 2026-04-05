from weasyprint import HTML
from jinja2 import Environment, FileSystemLoader
import json
import os

TEMPLATE_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "templates")
I18N_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "i18n")
env = Environment(loader=FileSystemLoader(TEMPLATE_DIR))


def load_translations(language: str) -> dict:
    path = os.path.join(I18N_DIR, f"{language}.json")
    if not os.path.exists(path):
        path = os.path.join(I18N_DIR, "en.json")
    with open(path) as f:
        return json.load(f)


def generate_pdf(payload) -> bytes:
    t = load_translations(payload.language)
    template_name = f"{payload.report_type}.html"
    try:
        template = env.get_template(template_name)
    except Exception:
        template = env.get_template("score_justification.html")

    html_content = template.render(
        t=t,
        customer_name=payload.customer_name,
        engagement_name=payload.engagement_name,
        overall_score=round(payload.overall_score, 2),
        overall_level=payload.overall_level,
        pillar_scores=payload.pillar_scores,
        gaps=payload.gaps,
        overrides=payload.overrides,
        language=payload.language,
        # BOARD report extras
        date=getattr(payload, 'date', ''),
        facilitator=getattr(payload, 'facilitator', ''),
        ai_readiness=getattr(payload, 'ai_readiness', 'N/A'),
        readiness_quadrant=getattr(payload, 'readiness_quadrant', 'N/A'),
        p0_gap_count=len([g for g in (payload.gaps or []) if getattr(g, 'priority', '') == 'P0']),
        total_responses=getattr(payload, 'total_responses', 0),
        pillar_count=len(payload.pillar_scores) if payload.pillar_scores else 0,
        capability_count=getattr(payload, 'capability_count', 28),
        top_gaps=(payload.gaps or [])[:5],
        top_strategies=getattr(payload, 'strategies', [])[:3],
        change_mgmt_days=getattr(payload, 'change_mgmt_days', 150),
    )

    pdf_bytes = HTML(string=html_content).write_pdf()
    return pdf_bytes
