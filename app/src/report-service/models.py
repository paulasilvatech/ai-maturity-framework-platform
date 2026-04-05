from pydantic import BaseModel
from typing import Optional


class CapabilityScoreData(BaseModel):
    id: str
    name: str
    score: float
    level: str
    weight: int


class PillarScoreData(BaseModel):
    pillar: int
    pillar_name: str
    overall_score: float
    maturity_level: str
    capabilities: list[CapabilityScoreData]


class GapItemData(BaseModel):
    capability_id: str
    capability_name: str
    pillar: int
    current_score: float
    target_level: float
    gap: float
    priority: str


class ReportRequest(BaseModel):
    assessment_id: str
    customer_name: str
    engagement_name: str
    language: str = "en"
    report_type: str  # "score_justification", "gap_analysis", "executive_summary", "roadmap"
    overall_score: float
    overall_level: str
    pillar_scores: list[PillarScoreData]
    gaps: list[GapItemData] = []
    overrides: list[dict] = []


class ReportResponse(BaseModel):
    format: str
    filename: str
    data_b64: str
