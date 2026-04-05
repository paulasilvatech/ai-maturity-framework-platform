from pydantic import BaseModel
from typing import Optional

class AnalyzeRequest(BaseModel):
    assessment_id: str
    customer_name: str
    overall_score: float
    overall_level: str
    pillar_scores: list[dict]
    gaps: list[dict] = []

class InsightItem(BaseModel):
    category: str  # "strength", "gap", "recommendation", "risk"
    title: str
    description: str
    confidence: float  # 0.0-1.0
    source: str  # "rule_based" or "ai_generated"
    capability_id: Optional[str] = None

class AnalyzeResponse(BaseModel):
    assessment_id: str
    insights: list[InsightItem]
    model_id: str
    prompt_hash: str
