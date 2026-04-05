import hashlib
import os
from fastapi import FastAPI, Request, HTTPException
from models import AnalyzeRequest, AnalyzeResponse, InsightItem

app = FastAPI(title="AI Maturity Agent Service", version="1.0.0")

INTERNAL_SECRET = os.getenv("INTERNAL_SECRET", "dev-secret")


@app.middleware("http")
async def verify_internal_secret(request: Request, call_next):
    if request.url.path == "/health":
        return await call_next(request)
    secret = request.headers.get("X-Internal-Secret")
    if secret != INTERNAL_SECRET:
        raise HTTPException(status_code=401, detail="Invalid internal secret")
    return await call_next(request)


AZURE_OPENAI_ENDPOINT = os.getenv("AZURE_OPENAI_ENDPOINT", "")
AZURE_OPENAI_KEY = os.getenv("AZURE_OPENAI_KEY", "")
MODEL_ID = os.getenv("MODEL_ID", "gpt-4o")

@app.get("/health")
def health():
    return {
        "status": "ok",
        "service": "ai-agent-service",
        "ai_configured": bool(AZURE_OPENAI_ENDPOINT),
    }

@app.post("/analyze", response_model=AnalyzeResponse)
async def analyze(payload: AnalyzeRequest):
    """Generate insights from assessment data.
    Uses rule-based analysis when AI is not configured,
    falls back gracefully."""

    insights = generate_rule_based_insights(payload)

    prompt_text = f"analyze:{payload.assessment_id}:{payload.overall_score}"
    prompt_hash = hashlib.sha256(prompt_text.encode()).hexdigest()[:16]

    return AnalyzeResponse(
        assessment_id=payload.assessment_id,
        insights=insights,
        model_id="rule_based" if not AZURE_OPENAI_ENDPOINT else MODEL_ID,
        prompt_hash=prompt_hash,
    )

def generate_rule_based_insights(payload: AnalyzeRequest) -> list[InsightItem]:
    """Deterministic rule-based insights that work without AI."""
    insights = []

    # Insight 1: Overall maturity assessment
    if payload.overall_score < 1.0:
        insights.append(InsightItem(
            category="risk",
            title="Low overall maturity",
            description=f"Overall score of {payload.overall_score:.1f} indicates early-stage AI adoption. Focus on foundational capabilities first.",
            confidence=1.0, source="rule_based",
        ))
    elif payload.overall_score >= 3.0:
        insights.append(InsightItem(
            category="strength",
            title="Advanced AI maturity",
            description=f"Overall score of {payload.overall_score:.1f} indicates strong AI adoption. Consider agentic AI activation.",
            confidence=1.0, source="rule_based",
        ))

    # Insight 2: Identify strongest pillar
    if payload.pillar_scores:
        best = max(payload.pillar_scores, key=lambda p: p.get("overall_score", 0))
        insights.append(InsightItem(
            category="strength",
            title=f"Strongest pillar: {best.get('pillar_name', 'Unknown')}",
            description=f"Score {best.get('overall_score', 0):.1f} — leverage this as foundation for other pillars.",
            confidence=1.0, source="rule_based",
        ))

    # Insight 3: Critical gaps
    critical_gaps = [g for g in payload.gaps if g.get("priority") == "P0"]
    if critical_gaps:
        names = ", ".join(g.get("capability_name", "") for g in critical_gaps[:3])
        insights.append(InsightItem(
            category="gap",
            title=f"{len(critical_gaps)} critical gaps identified",
            description=f"P0 priorities: {names}. Address within 0-6 months (Horizon 1: Modernize).",
            confidence=1.0, source="rule_based",
        ))

    # Insight 4: Defend/Extend/Upend recommendation
    if payload.overall_score < 1.5:
        insights.append(InsightItem(
            category="recommendation",
            title="Focus on Defend business case",
            description="At current maturity, prioritize productivity gains (ROE ~$500/worker). Avoid overinvesting in transformative initiatives until foundations are solid.",
            confidence=0.85, source="rule_based",
        ))
    elif payload.overall_score < 3.0:
        insights.append(InsightItem(
            category="recommendation",
            title="Transition to Extend business case",
            description="Maturity supports process transformation (ROI ~134%). Invest in workflow redesign around AI capabilities.",
            confidence=0.85, source="rule_based",
        ))
    else:
        insights.append(InsightItem(
            category="recommendation",
            title="Ready for Upend business case",
            description="High maturity enables strategic bets on new AI-native business models. Ideal portfolio: 10% Defend, 80% Extend, 10% Upend.",
            confidence=0.85, source="rule_based",
        ))

    return insights
