import base64
import os
from fastapi import FastAPI, Request, HTTPException
from models import ReportRequest, ReportResponse
from generators.pdf_generator import generate_pdf
from generators.docx_generator import generate_docx
from generators.pptx_generator import generate_pptx

app = FastAPI(title="AI Maturity Report Service", version="1.0.0")
INTERNAL_SECRET = os.getenv("INTERNAL_SECRET", "dev-secret")


@app.middleware("http")
async def verify_internal_secret(request: Request, call_next):
    if request.url.path == "/health":
        return await call_next(request)
    secret = request.headers.get("X-Internal-Secret")
    if secret != INTERNAL_SECRET:
        raise HTTPException(status_code=401, detail="Invalid internal secret")
    return await call_next(request)


@app.get("/health")
def health():
    return {"status": "ok", "service": "report-service"}


@app.post("/generate/report", response_model=ReportResponse)
async def generate_report(payload: ReportRequest):
    pdf_bytes = generate_pdf(payload)
    return ReportResponse(
        format="pdf",
        filename=f"{payload.report_type}_{payload.assessment_id}.pdf",
        data_b64=base64.b64encode(pdf_bytes).decode(),
    )


@app.post("/generate/docx", response_model=ReportResponse)
async def generate_docx_report(payload: ReportRequest):
    docx_bytes = generate_docx(payload)
    return ReportResponse(
        format="docx",
        filename=f"{payload.report_type}_{payload.assessment_id}.docx",
        data_b64=base64.b64encode(docx_bytes).decode(),
    )


@app.post("/generate/pptx", response_model=ReportResponse)
async def generate_pptx_report(payload: ReportRequest):
    pptx_bytes = generate_pptx(payload)
    return ReportResponse(
        format="pptx",
        filename=f"{payload.report_type}_{payload.assessment_id}.pptx",
        data_b64=base64.b64encode(pptx_bytes).decode(),
    )
