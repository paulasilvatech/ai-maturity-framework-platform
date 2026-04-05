#!/usr/bin/env python3
"""
Build complete scoring-criteria.json from questions_master.json.

Converts the array-based questions_master format into the object-based
scoring-criteria format consumed by the Rust backend (framework::FrameworkData).

Input:  docs/framework/questions_master.json (171 questions, 28 capabilities)
Output: docs/framework/scoring-criteria.json  (overwrite)
"""

import json
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
QM_PATH = os.path.join(ROOT, "docs", "framework", "questions_master.json")
SC_PATH = os.path.join(ROOT, "docs", "framework", "scoring-criteria.json")


def default_levels(question_text: str, unit: str) -> dict:
    """Generate default L0-L4 level descriptions based on question context."""
    return {
        "L0": {"threshold": "None", "description": "Not implemented or not measured"},
        "L1": {"threshold": "Basic", "description": "Initial/pilot stage, ad-hoc approach"},
        "L2": {"threshold": "Standard", "description": "Defined process, 50%+ adoption"},
        "L3": {"threshold": "Advanced", "description": "Measured and optimized, 75%+ adoption"},
        "L4": {"threshold": "Comprehensive", "description": "AI-driven, autonomous, 90%+ adoption"},
    }


def infer_unit(question_text: str) -> str:
    """Infer the measurement unit from question text."""
    q = question_text.lower()
    if "percentage" in q or "%" in q or "how many" in q or "what percentage" in q:
        return "percentage"
    if "how long" in q or "time" in q or "hours" in q or "minutes" in q:
        return "duration"
    if "how often" in q or "frequency" in q:
        return "frequency"
    if "do you" in q or "is there" in q or "are there" in q or "have you" in q:
        return "boolean"
    if "how many" in q or "count" in q or "number" in q:
        return "count"
    return "maturity_scale"


def infer_kpi(question_text: str, capability_name: str) -> str:
    """Infer a KPI name from question text."""
    # Shorten the question to a KPI-style label
    q = question_text.strip().rstrip("?").strip()
    if len(q) > 60:
        q = q[:57] + "..."
    return q


def build_scoring_json():
    with open(QM_PATH, "r") as f:
        qm = json.load(f)

    # Preserve existing scoring-criteria.json data for questions that already have levels
    existing = {}
    if os.path.exists(SC_PATH):
        with open(SC_PATH, "r") as f:
            existing = json.load(f)

    # Build output structure
    output = {
        "metadata": {
            "version": qm["metadata"]["version"],
            "date": qm["metadata"]["date"],
            "description": "AI Maturity Scoring Criteria — Complete (28 capabilities, 171 questions)",
            "total_questions": qm["metadata"]["total_questions"],
        },
        "maturity_levels": existing.get("maturity_levels", {
            "L0": {"name": "Traditional", "range": "0.0 - 0.4", "description": "Manual, ad-hoc, no AI adoption"},
            "L1": {"name": "AI-Assisted", "range": "0.5 - 1.4", "description": "Piloting AI tools, <20% adoption"},
            "L2": {"name": "AI-Enhanced", "range": "1.5 - 2.4", "description": "Significant AI adoption 50%+"},
            "L3": {"name": "AI-Optimized", "range": "2.5 - 3.4", "description": "Wide AI adoption 75%+, AI agents"},
            "L4": {"name": "Agentic/Autonomous", "range": "3.5 - 4.0", "description": "Full AI integration, multi-agent"},
        }),
        "question_weights": existing.get("question_weights", {
            "1.0": "Critical - Core adoption/maturity indicator",
            "0.8": "Important - Key performance metric",
            "0.5": "Complementary - Supporting practice",
            "0.3": "Context - Background information",
        }),
    }

    # Add executive discovery section
    ed = qm["executive_discovery"]
    ed_questions = {}
    for cat_name, cat_data in ed["categories"].items():
        for q in cat_data["questions"]:
            ed_questions[q["id"]] = {
                "question": q["question"],
                "weight": q["weight"],
                "unit": infer_unit(q["question"]),
                "kpi": infer_kpi(q["question"], cat_name),
                "evidence": q.get("evidence", ""),
                "category": cat_name,
                "pe": q.get("pe", False),
                "levels": default_levels(q["question"], infer_unit(q["question"])),
            }
    output["executive_discovery"] = {
        "session": ed["session"],
        "name": ed["name"],
        "duration": ed["duration"],
        "participants": ed["participants"],
        "questions": ed_questions,
    }

    # Process each pillar
    for pillar in qm["pillars"]:
        pillar_num = int(pillar["id"].replace("P", ""))
        pillar_key = f"pillar_{pillar_num}"
        existing_pillar = existing.get(pillar_key, {})
        existing_caps = existing_pillar.get("capabilities", {})

        capabilities = {}
        for cap in pillar["capabilities"]:
            cap_id = cap["id"]
            existing_cap = existing_caps.get(cap_id, {})
            existing_questions = existing_cap.get("questions", {})

            questions = {}
            for q in cap["questions"]:
                q_id = q["id"]
                # Reuse existing question data if available (has levels/kpi/unit)
                if q_id in existing_questions:
                    questions[q_id] = existing_questions[q_id]
                    # Update fields from master that may have changed
                    questions[q_id]["question"] = q["question"]
                    questions[q_id]["weight"] = q["weight"]
                    if q.get("evidence"):
                        questions[q_id]["evidence"] = q["evidence"]
                    questions[q_id]["pe"] = q.get("pe", False)
                else:
                    unit = infer_unit(q["question"])
                    questions[q_id] = {
                        "question": q["question"],
                        "weight": q["weight"],
                        "unit": unit,
                        "kpi": infer_kpi(q["question"], cap["name"]),
                        "evidence": q.get("evidence", ""),
                        "pe": q.get("pe", False),
                        "levels": default_levels(q["question"], unit),
                    }

            capabilities[cap_id] = {
                "name": cap["name"],
                "weight": cap["weight"],
                "pe_relevance": cap.get("pe_relevance", "MEDIUM"),
                "questions": questions,
            }

        output[pillar_key] = {
            "name": pillar["name"],
            "capabilities": capabilities,
        }

    # Write output
    with open(SC_PATH, "w") as f:
        json.dump(output, f, indent=2, ensure_ascii=False)

    # Verify
    total_caps = sum(
        len(output[k]["capabilities"])
        for k in output
        if k.startswith("pillar_")
    )
    total_qs = sum(
        len(cap["questions"])
        for k in output
        if k.startswith("pillar_")
        for cap in output[k]["capabilities"].values()
    )
    ed_qs = len(output["executive_discovery"]["questions"])

    print(f"Generated {SC_PATH}")
    print(f"  Pillars: {sum(1 for k in output if k.startswith('pillar_'))}")
    print(f"  Capabilities: {total_caps}")
    print(f"  Pillar questions: {total_qs}")
    print(f"  Executive discovery questions: {ed_qs}")
    print(f"  Total questions: {total_qs + ed_qs}")


if __name__ == "__main__":
    build_scoring_json()
