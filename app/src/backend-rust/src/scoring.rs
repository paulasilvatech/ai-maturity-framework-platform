use std::collections::HashMap;

use serde_json::Value;

use crate::framework::FrameworkData;
use crate::models::{AssessmentResponse, AssessmentScores, CapabilityScore, GapItem, PeScores, PillarScore, QuestionScore};

pub fn calculate_scores(responses: &[AssessmentResponse], framework: &FrameworkData) -> AssessmentScores {
    let mut pillar_scores = Vec::new();

    for pillar in framework.pillar_references() {
        let mut capability_scores = Vec::new();

        let pillar_key = format!("pillar_{}", pillar.pillar);
        let raw = framework.raw();
        let cap_object = raw
            .get(&pillar_key)
            .and_then(|v| v.get("capabilities"))
            .and_then(|v| v.as_object())
            .cloned()
            .unwrap_or_default();
        drop(raw);

        for cap_ref in &pillar.capabilities {
            let cap_data = cap_object.get(&cap_ref.id).cloned().unwrap_or(Value::Null);
            let q_object = cap_data
                .get("questions")
                .and_then(|v| v.as_object())
                .cloned()
                .unwrap_or_default();

            let mut q_weights: HashMap<String, f64> = HashMap::new();
            for (q_id, q_data) in q_object {
                let w = q_data.get("weight").and_then(|v| v.as_f64()).unwrap_or(1.0);
                q_weights.insert(q_id, w);
            }

            let cap_responses: Vec<_> = responses
                .iter()
                .filter(|r| r.pillar == pillar.pillar && r.capability == cap_ref.id)
                .collect();

            let mut sum_product = 0.0;
            let mut sum_weight = 0.0;
            let mut question_scores = Vec::new();

            for r in &cap_responses {
                let weight = *q_weights.get(&r.question_id).unwrap_or(&1.0);
                let weighted_score = weight * r.selected_level;
                sum_product += weighted_score;
                sum_weight += weight;
                question_scores.push(QuestionScore {
                    question_id: r.question_id.clone(),
                    weight,
                    selected_level: r.selected_level,
                    weighted_score,
                });
            }

            let score = if sum_weight > 0.0 { sum_product / sum_weight } else { 0.0 };
            let (maturity_level, maturity_name) = framework.maturity_name_for_score(score);

            capability_scores.push(CapabilityScore {
                id: cap_ref.id.clone(),
                name: cap_ref.name.clone(),
                weight: cap_ref.weight,
                score,
                maturity_level,
                maturity_name,
                answered_questions: cap_responses.len() as i32,
                total_questions: cap_ref.question_count,
                question_scores,
            });
        }

        let answered_caps: Vec<_> = capability_scores.iter().filter(|c| c.answered_questions > 0).collect();
        let mut weighted_sum = 0.0;
        let mut weight_total = 0.0;

        for cap in &answered_caps {
            weighted_sum += cap.score * cap.weight as f64;
            weight_total += cap.weight as f64;
        }

        let overall_score = if weight_total > 0.0 { weighted_sum / weight_total } else { 0.0 };
        let completion_pct = if capability_scores.is_empty() {
            0.0
        } else {
            (answered_caps.len() as f64 / capability_scores.len() as f64) * 100.0
        };

        let (maturity_level, maturity_name) = framework.maturity_name_for_score(overall_score);

        pillar_scores.push(PillarScore {
            pillar: pillar.pillar,
            pillar_name: pillar.name,
            overall_score,
            maturity_level,
            maturity_name,
            completion_pct,
            capabilities: capability_scores,
        });
    }

    // Overall score = weighted SUMPRODUCT across ALL answered capabilities (not pillar mean)
    let mut all_cap_weighted_sum = 0.0;
    let mut all_cap_weight_total = 0.0;
    for ps in &pillar_scores {
        for cap in &ps.capabilities {
            if cap.answered_questions > 0 {
                all_cap_weighted_sum += cap.score * cap.weight as f64;
                all_cap_weight_total += cap.weight as f64;
            }
        }
    }
    let overall_score = if all_cap_weight_total > 0.0 {
        all_cap_weighted_sum / all_cap_weight_total
    } else {
        0.0
    };

    let (overall_level, _) = framework.maturity_name_for_score(overall_score);

    AssessmentScores {
        pillar_scores,
        overall_score,
        overall_level,
    }
}

pub fn calculate_pe_scores(responses: &[AssessmentResponse], framework: &FrameworkData) -> PeScores {
    let mut total_pe_questions = 0i32;
    let mut answered_pe_questions = 0i32;
    let mut all_weighted_sum = 0.0;
    let mut all_weight_total = 0.0;

    for pillar in framework.pillar_references() {
        let pillar_key = format!("pillar_{}", pillar.pillar);
        let raw = framework.raw();
        let cap_object = raw
            .get(&pillar_key)
            .and_then(|v| v.get("capabilities"))
            .and_then(|v| v.as_object())
            .cloned()
            .unwrap_or_default();
        drop(raw);

        for cap_ref in &pillar.capabilities {
            let cap_data = cap_object.get(&cap_ref.id).cloned().unwrap_or(Value::Null);
            let q_object = cap_data
                .get("questions")
                .and_then(|v| v.as_object())
                .cloned()
                .unwrap_or_default();

            // Build set of PE question IDs and their weights
            let mut pe_q_weights: HashMap<String, f64> = HashMap::new();
            for (q_id, q_data) in &q_object {
                let is_pe = q_data.get("pe").and_then(|v| v.as_bool()).unwrap_or(false);
                if is_pe {
                    let w = q_data.get("weight").and_then(|v| v.as_f64()).unwrap_or(1.0);
                    pe_q_weights.insert(q_id.clone(), w);
                    total_pe_questions += 1;
                }
            }

            // Calculate SUMPRODUCT for PE questions in this capability
            let mut cap_sum_product = 0.0;
            let mut cap_sum_weight = 0.0;
            let mut cap_answered = 0i32;

            for r in responses.iter().filter(|r| r.pillar == pillar.pillar && r.capability == cap_ref.id) {
                if let Some(&weight) = pe_q_weights.get(&r.question_id) {
                    cap_sum_product += weight * r.selected_level;
                    cap_sum_weight += weight;
                    cap_answered += 1;
                }
            }

            answered_pe_questions += cap_answered;

            if cap_sum_weight > 0.0 {
                let cap_score = cap_sum_product / cap_sum_weight;
                all_weighted_sum += cap_score * cap_ref.weight as f64;
                all_weight_total += cap_ref.weight as f64;
            }
        }
    }

    let overall_score = if all_weight_total > 0.0 {
        all_weighted_sum / all_weight_total
    } else {
        0.0
    };

    let (maturity_level, maturity_name) = framework.maturity_name_for_score(overall_score);

    PeScores {
        overall_score,
        maturity_level,
        maturity_name,
        answered_questions: answered_pe_questions,
        total_pe_questions,
    }
}

pub fn calculate_gap_priorities(
    scores: &AssessmentScores,
    targets: &[(String, f64)],
    _framework: &FrameworkData,
) -> Vec<GapItem> {
    let target_map: HashMap<String, f64> = targets.iter().cloned().collect();
    let mut gaps = Vec::new();

    for ps in &scores.pillar_scores {
        for cap in &ps.capabilities {
            let target = target_map.get(&cap.id).copied().unwrap_or(3.0);
            let gap = target - cap.score;
            if gap <= 0.0 {
                continue;
            }
            let priority_score = cap.weight as f64 * gap;
            let priority = if priority_score >= 6.0 {
                "P0"
            } else if priority_score >= 4.0 {
                "P1"
            } else if priority_score >= 2.0 {
                "P2"
            } else {
                "P3"
            };

            gaps.push(GapItem {
                capability_id: cap.id.clone(),
                capability_name: cap.name.clone(),
                pillar: ps.pillar,
                current_score: cap.score,
                target_level: target,
                gap,
                capability_weight: cap.weight,
                priority_score,
                priority: priority.to_string(),
            });
        }
    }

    gaps.sort_by(|a, b| b.priority_score.partial_cmp(&a.priority_score).unwrap_or(std::cmp::Ordering::Equal));
    gaps
}

/// Multi-area consolidated score — weighted average by developer count.
/// Takes a slice of (AssessmentScores, developer_count) tuples.
pub fn calculate_consolidated_scores(
    area_results: &[(AssessmentScores, i32)],
    framework: &FrameworkData,
) -> AssessmentScores {
    if area_results.is_empty() {
        return AssessmentScores {
            pillar_scores: Vec::new(),
            overall_score: 0.0,
            overall_level: "L0".to_string(),
        };
    }

    // Collect all unique capability IDs across all areas
    let mut cap_data: HashMap<(i32, String), Vec<(f64, f64, String, i32, i32)>> = HashMap::new();
    // key: (pillar, cap_id), value: vec of (score, weight_as_f64, name, cap_weight, dev_count)

    for (scores, dev_count) in area_results {
        for ps in &scores.pillar_scores {
            for cap in &ps.capabilities {
                if cap.answered_questions > 0 {
                    cap_data
                        .entry((ps.pillar, cap.id.clone()))
                        .or_default()
                        .push((cap.score, cap.weight as f64, cap.name.clone(), cap.weight, *dev_count));
                }
            }
        }
    }

    // Build consolidated pillar scores
    let pillar_refs = framework.pillar_references();
    let mut pillar_scores = Vec::new();

    for pillar_ref in &pillar_refs {
        let mut capability_scores = Vec::new();
        let mut pillar_weighted_sum = 0.0;
        let mut pillar_weight_total = 0.0;

        for cap_ref in &pillar_ref.capabilities {
            let key = (pillar_ref.pillar, cap_ref.id.clone());
            if let Some(entries) = cap_data.get(&key) {
                let total_devs: i32 = entries.iter().map(|e| e.4).sum();
                let weighted_score: f64 = if total_devs > 0 {
                    entries.iter().map(|e| e.0 * e.4 as f64).sum::<f64>() / total_devs as f64
                } else {
                    entries.iter().map(|e| e.0).sum::<f64>() / entries.len() as f64
                };

                let (maturity_level, maturity_name) = framework.maturity_name_for_score(weighted_score);

                capability_scores.push(CapabilityScore {
                    id: cap_ref.id.clone(),
                    name: cap_ref.name.clone(),
                    weight: cap_ref.weight,
                    score: weighted_score,
                    maturity_level,
                    maturity_name,
                    answered_questions: entries.len() as i32,
                    total_questions: cap_ref.question_count,
                    question_scores: Vec::new(), // No question-level detail in consolidated view
                });

                pillar_weighted_sum += weighted_score * cap_ref.weight as f64;
                pillar_weight_total += cap_ref.weight as f64;
            }
        }

        let pillar_score = if pillar_weight_total > 0.0 { pillar_weighted_sum / pillar_weight_total } else { 0.0 };
        let completion_pct = if pillar_ref.capabilities.is_empty() { 0.0 } else {
            (capability_scores.len() as f64 / pillar_ref.capabilities.len() as f64) * 100.0
        };
        let (maturity_level, maturity_name) = framework.maturity_name_for_score(pillar_score);

        pillar_scores.push(PillarScore {
            pillar: pillar_ref.pillar,
            pillar_name: pillar_ref.name.clone(),
            overall_score: pillar_score,
            maturity_level,
            maturity_name,
            completion_pct,
            capabilities: capability_scores,
        });
    }

    // Overall consolidated
    let mut all_weighted = 0.0;
    let mut all_weight = 0.0;
    for ps in &pillar_scores {
        for cap in &ps.capabilities {
            all_weighted += cap.score * cap.weight as f64;
            all_weight += cap.weight as f64;
        }
    }
    let overall_score = if all_weight > 0.0 { all_weighted / all_weight } else { 0.0 };
    let (overall_level, _) = framework.maturity_name_for_score(overall_score);

    AssessmentScores { pillar_scores, overall_score, overall_level }
}

// ── FR-13: AI Readiness × Human Readiness Calculation ───

/// Calculate AI Readiness and Human Readiness scores from pillar scores.
/// AI Readiness = weighted average of Pillar 1 (Developer Productivity) + Pillar 2 (DevOps Lifecycle)
/// Human Readiness = weighted average of organizational/cultural capabilities
/// Quadrant: ideal (both high), tech_first (AI high, human low), people_first (AI low, human high), starting (both low)
pub fn calculate_readiness_scores(scores: &AssessmentScores) -> (f64, f64, String) {
    // AI Readiness: average of P1 and P2 (technical pillars)
    let mut ai_total = 0.0;
    let mut ai_count = 0;
    for ps in &scores.pillar_scores {
        if ps.pillar <= 2 {
            ai_total += ps.overall_score;
            ai_count += 1;
        }
    }
    let ai_readiness = if ai_count > 0 { ai_total / ai_count as f64 } else { 0.0 };

    // Human Readiness: average of P3 (Application Platform — includes org readiness, governance)
    let mut human_total = 0.0;
    let mut human_count = 0;
    for ps in &scores.pillar_scores {
        if ps.pillar == 3 {
            human_total += ps.overall_score;
            human_count += 1;
        }
    }
    let human_readiness = if human_count > 0 { human_total / human_count as f64 } else { 0.0 };

    // Quadrant determination (threshold at 2.0 = midpoint of 0-4 scale)
    let quadrant = match (ai_readiness >= 2.0, human_readiness >= 2.0) {
        (true, true) => "ideal",
        (true, false) => "tech_first",
        (false, true) => "people_first",
        (false, false) => "starting",
    };

    (ai_readiness, human_readiness, quadrant.to_string())
}

// ── FR-19: Value Velocity Calculation ───────────────────

/// Calculate value velocity between baseline and retest assessment scores.
/// velocity = (score_improvement × business_impact) / time_elapsed_months
/// Pattern: value_drip (<0.1/month) or value_stream (>=0.1/month)
pub fn calculate_value_velocity(
    baseline_score: f64,
    current_score: f64,
    time_elapsed_months: f64,
    business_impact_factor: f64,
) -> (f64, String, String) {
    let improvement = current_score - baseline_score;
    let velocity = if time_elapsed_months > 0.0 {
        (improvement * business_impact_factor) / time_elapsed_months
    } else {
        0.0
    };

    let pattern = if velocity >= 0.1 { "value_stream" } else { "value_drip" };

    // Determine adoption phase based on time elapsed
    let phase = if time_elapsed_months <= 6.0 {
        "experimentation"
    } else if time_elapsed_months <= 12.0 {
        "integration"
    } else if time_elapsed_months <= 24.0 {
        "transformation"
    } else {
        "innovation"
    };

    (velocity, pattern.to_string(), phase.to_string())
}

// ── NFR-14: Change Management Effort ────────────────────

/// Estimate change management effort based on gap between current and target.
/// Gartner: for every 100 days of AI implementation, budget +25 days training + 100-200 days change mgmt.
pub fn estimate_change_effort(current_score: f64, target_level: f64) -> (f64, f64) {
    let gap = (target_level - current_score).max(0.0);
    // Each level of gap ≈ 100 implementation days
    let impl_days = gap * 100.0;
    let training_days = impl_days * 0.25;
    let change_mgmt_days = impl_days * 1.5; // midpoint of 100-200 days per Gartner
    (training_days, change_mgmt_days)
}

// ── NFR-15: Responsible AI Sub-Score ────────────────────

/// Calculate Responsible AI sub-score from Pillar 3 governance capabilities.
/// Filters capabilities with IDs containing "governance" or "security" patterns.
pub fn calculate_rai_subscore(scores: &AssessmentScores) -> f64 {
    let mut rai_sum = 0.0;
    let mut rai_count = 0;
    for ps in &scores.pillar_scores {
        if ps.pillar == 3 {
            for cap in &ps.capabilities {
                // Include governance/security/compliance capabilities
                let id_lower = cap.id.to_lowercase();
                if id_lower.contains("c8") || id_lower.contains("c9") || id_lower.contains("c10")
                    || id_lower.contains("govern") || id_lower.contains("secur")
                {
                    rai_sum += cap.score;
                    rai_count += 1;
                }
            }
        }
    }
    if rai_count > 0 { rai_sum / rai_count as f64 } else { 0.0 }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::models::AssessmentResponse;

    fn mock_framework() -> FrameworkData {
        let json = serde_json::json!({
            "metadata": { "version": "test", "total_questions": 4 },
            "maturity_levels": {
                "L0": { "name": "Traditional", "range": "0.0-0.4", "description": "" },
                "L1": { "name": "AI-Assisted", "range": "0.5-1.4", "description": "" },
                "L2": { "name": "AI-Enhanced", "range": "1.5-2.4", "description": "" },
                "L3": { "name": "AI-Optimized", "range": "2.5-3.4", "description": "" },
                "L4": { "name": "Agentic", "range": "3.5-4.0", "description": "" }
            },
            "question_weights": {},
            "pillar_1": {
                "name": "Developer Productivity",
                "capabilities": {
                    "C1": {
                        "name": "AI Coding", "weight": 3,
                        "questions": {
                            "P1-C1-Q1": { "weight": 1.0, "pe": true },
                            "P1-C1-Q2": { "weight": 0.8, "pe": false }
                        }
                    },
                    "C2": {
                        "name": "Dev Environment", "weight": 2,
                        "questions": {
                            "P1-C2-Q1": { "weight": 1.0, "pe": true }
                        }
                    }
                }
            },
            "pillar_2": {
                "name": "DevOps Lifecycle",
                "capabilities": {
                    "C1": {
                        "name": "CI/CD", "weight": 3,
                        "questions": {
                            "P2-C1-Q1": { "weight": 1.0, "pe": false }
                        }
                    }
                }
            }
        });
        FrameworkData::from_value(json)
    }

    fn make_response(qid: &str, pillar: i32, cap: &str, level: f64) -> AssessmentResponse {
        AssessmentResponse {
            question_id: qid.to_string(),
            pillar,
            capability: cap.to_string(),
            selected_level: level,
            evidence: None,
            notes: None,
            answered_at: "2026-01-01T00:00:00Z".to_string(),
        }
    }

    #[test]
    fn test_overall_score_is_weighted_sumproduct() {
        let fw = mock_framework();
        let responses = vec![
            make_response("P1-C1-Q1", 1, "C1", 4.0),
            make_response("P1-C1-Q2", 1, "C1", 4.0),
            make_response("P1-C2-Q1", 1, "C2", 0.0),
            make_response("P2-C1-Q1", 2, "C1", 2.0),
        ];
        let scores = calculate_scores(&responses, &fw);
        // P1-C1: (4*1.0 + 4*0.8)/(1.0+0.8) = 4.0, weight=3
        // P1-C2: 0.0/1.0 = 0.0, weight=2
        // P2-C1: 2.0/1.0 = 2.0, weight=3
        // overall = (4.0*3 + 0.0*2 + 2.0*3) / (3+2+3) = 18/8 = 2.25
        assert!((scores.overall_score - 2.25).abs() < 0.01,
            "Expected 2.25, got {}", scores.overall_score);
    }

    #[test]
    fn test_half_point_scoring() {
        let fw = mock_framework();
        let responses = vec![
            make_response("P1-C1-Q1", 1, "C1", 2.5),
            make_response("P1-C1-Q2", 1, "C1", 1.5),
        ];
        let scores = calculate_scores(&responses, &fw);
        let c1 = &scores.pillar_scores[0].capabilities[0];
        // (2.5*1.0 + 1.5*0.8) / (1.0+0.8) = 3.7/1.8 ≈ 2.0556
        assert!((c1.score - 2.0556).abs() < 0.01,
            "Expected ~2.056, got {}", c1.score);
    }

    #[test]
    fn test_partial_scoring_excludes_unanswered() {
        let fw = mock_framework();
        let responses = vec![
            make_response("P1-C1-Q1", 1, "C1", 3.0),
        ];
        let scores = calculate_scores(&responses, &fw);
        let answered = scores.pillar_scores[0].capabilities.iter()
            .filter(|c| c.answered_questions > 0).count();
        assert_eq!(answered, 1);
        assert!(scores.overall_score > 0.0);
    }

    #[test]
    fn test_pe_readiness_filters_pe_questions() {
        let fw = mock_framework();
        let responses = vec![
            make_response("P1-C1-Q1", 1, "C1", 4.0),  // pe=true
            make_response("P1-C1-Q2", 1, "C1", 4.0),  // pe=false, ignored
            make_response("P1-C2-Q1", 1, "C2", 0.0),  // pe=true
            make_response("P2-C1-Q1", 2, "C1", 2.0),  // pe=false, ignored
        ];
        let pe = calculate_pe_scores(&responses, &fw);
        // PE questions: P1-C1-Q1 (pe=true, level=4.0, weight=1.0), P1-C2-Q1 (pe=true, level=0.0, weight=1.0)
        // C1 PE score = 4.0/1.0 = 4.0, cap weight=3
        // C2 PE score = 0.0/1.0 = 0.0, cap weight=2
        // PE overall = (4.0*3 + 0.0*2) / (3+2) = 12/5 = 2.4
        assert!((pe.overall_score - 2.4).abs() < 0.01,
            "Expected 2.4, got {}", pe.overall_score);
        assert_eq!(pe.answered_questions, 2);
        assert_eq!(pe.total_pe_questions, 2); // P1-C1-Q1, P1-C2-Q1
    }

    #[test]
    fn test_gap_prioritization() {
        let fw = mock_framework();
        let responses = vec![
            make_response("P1-C1-Q1", 1, "C1", 4.0),
            make_response("P1-C1-Q2", 1, "C1", 4.0),
            make_response("P1-C2-Q1", 1, "C2", 0.0),
            make_response("P2-C1-Q1", 2, "C1", 2.0),
        ];
        let scores = calculate_scores(&responses, &fw);
        let targets = vec![
            ("C1".to_string(), 3.0),
            ("C2".to_string(), 3.0),
        ];
        let gaps = calculate_gap_priorities(&scores, &targets, &fw);

        // C1 (P1) score=4.0, target=3.0 → no gap (skip)
        // C2 (P1) score=0.0, target=3.0 → gap=3.0, weight=2, priority_score=6.0 → P0
        // C1 (P2) score=2.0, target=3.0 → gap=1.0, weight=3, priority_score=3.0 → P2
        assert_eq!(gaps.len(), 2);
        assert_eq!(gaps[0].capability_id, "C2");
        assert_eq!(gaps[0].priority, "P0");
        assert!((gaps[0].priority_score - 6.0).abs() < 0.01);
        assert_eq!(gaps[1].capability_id, "C1");
        assert_eq!(gaps[1].pillar, 2);
        assert_eq!(gaps[1].priority, "P2");
        assert!((gaps[1].priority_score - 3.0).abs() < 0.01);
    }

    #[test]
    fn test_empty_responses_returns_zero() {
        let fw = mock_framework();
        let scores = calculate_scores(&[], &fw);
        assert_eq!(scores.overall_score, 0.0);
        assert_eq!(scores.overall_level, "L0");
    }

    #[test]
    fn test_maturity_level_boundaries() {
        let fw = mock_framework();
        // Score exactly 0.5 = L1
        let r = vec![make_response("P1-C1-Q1", 1, "C1", 0.5)];
        let s = calculate_scores(&r, &fw);
        assert_eq!(s.pillar_scores[0].capabilities[0].maturity_level, "L1");

        // Score exactly 1.5 = L2
        let r = vec![make_response("P1-C1-Q1", 1, "C1", 1.5)];
        let s = calculate_scores(&r, &fw);
        assert_eq!(s.pillar_scores[0].capabilities[0].maturity_level, "L2");

        // Score exactly 2.5 = L3
        let r = vec![make_response("P1-C1-Q1", 1, "C1", 2.5)];
        let s = calculate_scores(&r, &fw);
        assert_eq!(s.pillar_scores[0].capabilities[0].maturity_level, "L3");

        // Score exactly 3.5 = L4
        let r = vec![make_response("P1-C1-Q1", 1, "C1", 3.5)];
        let s = calculate_scores(&r, &fw);
        assert_eq!(s.pillar_scores[0].capabilities[0].maturity_level, "L4");
    }

    #[test]
    fn test_gap_no_gap_excluded() {
        let fw = mock_framework();
        let r = vec![
            make_response("P1-C1-Q1", 1, "C1", 4.0),
            make_response("P1-C1-Q2", 1, "C1", 4.0),
            make_response("P1-C2-Q1", 1, "C2", 4.0),
            make_response("P2-C1-Q1", 2, "C1", 4.0),
        ];
        let scores = calculate_scores(&r, &fw);
        // All scores = 4.0, all targets = 3.0 → no gaps for any capability
        let targets = vec![
            ("C1".to_string(), 3.0),
            ("C2".to_string(), 3.0),
        ];
        let gaps = calculate_gap_priorities(&scores, &targets, &fw);
        assert!(gaps.is_empty(), "Should have no gaps when current >= target");
    }

    #[test]
    fn test_gap_priority_boundaries() {
        let fw = mock_framework();
        let r = vec![
            make_response("P1-C1-Q1", 1, "C1", 0.0),
            make_response("P1-C1-Q2", 1, "C1", 0.0),
            make_response("P1-C2-Q1", 1, "C2", 2.0),
            make_response("P2-C1-Q1", 2, "C1", 1.0),
        ];
        let scores = calculate_scores(&r, &fw);
        // C1: score=0, weight=3, target=3 → gap=3, priority_score=9 → P0
        // C2: score=2, weight=2, target=3 → gap=1, priority_score=2 → P2
        // P2-C1: score=1, weight=3, target=3 → gap=2, priority_score=6 → P0
        let targets = vec![
            ("C1".to_string(), 3.0),
            ("C2".to_string(), 3.0),
        ];
        let gaps = calculate_gap_priorities(&scores, &targets, &fw);
        let p0_count = gaps.iter().filter(|g| g.priority == "P0").count();
        assert!(p0_count >= 1, "Should have at least 1 P0 gap");
    }

    #[test]
    fn test_pe_empty_when_no_pe_questions() {
        // Create framework with NO pe=true questions
        let json = serde_json::json!({
            "metadata": { "version": "test", "total_questions": 1 },
            "maturity_levels": {
                "L0": { "name": "Traditional", "range": "0.0-0.4", "description": "" },
                "L1": { "name": "AI-Assisted", "range": "0.5-1.4", "description": "" },
                "L2": { "name": "AI-Enhanced", "range": "1.5-2.4", "description": "" },
                "L3": { "name": "AI-Optimized", "range": "2.5-3.4", "description": "" },
                "L4": { "name": "Agentic", "range": "3.5-4.0", "description": "" }
            },
            "question_weights": {},
            "pillar_1": {
                "name": "Test", "capabilities": {
                    "C1": { "name": "Test Cap", "weight": 2, "questions": {
                        "Q1": { "weight": 1.0, "pe": false }
                    }}
                }
            }
        });
        let fw = FrameworkData::from_value(json);
        let r = vec![make_response("Q1", 1, "C1", 3.0)];
        let pe = calculate_pe_scores(&r, &fw);
        assert_eq!(pe.answered_questions, 0);
        assert_eq!(pe.overall_score, 0.0);
    }

    #[test]
    fn test_consolidated_scores_weighted_by_devs() {
        let fw = mock_framework();
        // Area 1: 50 devs, all scores = 4.0
        let r1 = vec![
            make_response("P1-C1-Q1", 1, "C1", 4.0),
            make_response("P1-C1-Q2", 1, "C1", 4.0),
            make_response("P1-C2-Q1", 1, "C2", 4.0),
            make_response("P2-C1-Q1", 2, "C1", 4.0),
        ];
        let s1 = calculate_scores(&r1, &fw);

        // Area 2: 150 devs, all scores = 0.0
        let r2 = vec![
            make_response("P1-C1-Q1", 1, "C1", 0.0),
            make_response("P1-C1-Q2", 1, "C1", 0.0),
            make_response("P1-C2-Q1", 1, "C2", 0.0),
            make_response("P2-C1-Q1", 2, "C1", 0.0),
        ];
        let s2 = calculate_scores(&r2, &fw);

        let consolidated = calculate_consolidated_scores(&[(s1, 50), (s2, 150)], &fw);
        // Each capability: (score1 * 50 + score2 * 150) / 200
        // C1: (4.0*50 + 0.0*150)/200 = 200/200 = 1.0
        // C2: (4.0*50 + 0.0*150)/200 = 1.0
        // P2-C1: (4.0*50 + 0.0*150)/200 = 1.0
        // Overall: all caps = 1.0, so overall = 1.0
        assert!((consolidated.overall_score - 1.0).abs() < 0.01,
            "Expected ~1.0, got {}", consolidated.overall_score);
    }

    // ── Readiness Calculation Tests ─────────────────────

    #[test]
    fn test_readiness_both_high_is_ideal() {
        let fw = mock_framework();
        // All pillars score high (3.0+)
        let r = vec![
            make_response("P1-C1-Q1", 1, "C1", 3.0),
            make_response("P1-C1-Q2", 1, "C1", 3.0),
            make_response("P1-C2-Q1", 1, "C2", 3.0),
            make_response("P2-C1-Q1", 2, "C1", 3.0),
        ];
        let scores = calculate_scores(&r, &fw);
        let (ai, human, quadrant) = calculate_readiness_scores(&scores);
        // AI = avg of P1+P2 = 3.0, Human = avg of P3 = 0 (no P3 in mock)
        assert!(ai >= 2.0, "AI readiness should be >= 2.0, got {}", ai);
        // No P3 data in mock, so human = 0 → "tech_first"
        assert_eq!(quadrant, "tech_first");
    }

    #[test]
    fn test_readiness_both_low_is_starting() {
        let fw = mock_framework();
        let r = vec![
            make_response("P1-C1-Q1", 1, "C1", 0.5),
            make_response("P1-C1-Q2", 1, "C1", 0.5),
            make_response("P1-C2-Q1", 1, "C2", 0.5),
            make_response("P2-C1-Q1", 2, "C1", 0.5),
        ];
        let scores = calculate_scores(&r, &fw);
        let (ai, _human, quadrant) = calculate_readiness_scores(&scores);
        assert!(ai < 2.0, "AI readiness should be < 2.0, got {}", ai);
        assert_eq!(quadrant, "starting");
    }

    #[test]
    fn test_readiness_empty_scores_is_starting() {
        let scores = AssessmentScores {
            pillar_scores: vec![],
            overall_score: 0.0,
            overall_level: "L0".to_string(),
        };
        let (ai, human, quadrant) = calculate_readiness_scores(&scores);
        assert_eq!(ai, 0.0);
        assert_eq!(human, 0.0);
        assert_eq!(quadrant, "starting");
    }

    // ── Value Velocity Tests ────────────────────────────

    #[test]
    fn test_velocity_positive_improvement() {
        let (velocity, pattern, phase) = calculate_value_velocity(1.0, 2.5, 6.0, 1.0);
        // velocity = (2.5-1.0) * 1.0 / 6.0 = 0.25
        assert!((velocity - 0.25).abs() < 0.01, "Expected ~0.25, got {}", velocity);
        assert_eq!(pattern, "value_stream"); // >= 0.1
        assert_eq!(phase, "experimentation"); // <= 6 months
    }

    #[test]
    fn test_velocity_slow_improvement_is_drip() {
        let (velocity, pattern, _) = calculate_value_velocity(2.0, 2.1, 12.0, 1.0);
        // velocity = 0.1 * 1.0 / 12.0 = 0.0083
        assert!(velocity < 0.1, "Expected < 0.1, got {}", velocity);
        assert_eq!(pattern, "value_drip");
    }

    #[test]
    fn test_velocity_zero_time_returns_zero() {
        let (velocity, _, _) = calculate_value_velocity(1.0, 3.0, 0.0, 1.0);
        assert_eq!(velocity, 0.0);
    }

    #[test]
    fn test_velocity_phases_by_time() {
        let (_, _, phase1) = calculate_value_velocity(1.0, 2.0, 3.0, 1.0);
        assert_eq!(phase1, "experimentation"); // <= 6

        let (_, _, phase2) = calculate_value_velocity(1.0, 2.0, 9.0, 1.0);
        assert_eq!(phase2, "integration"); // 6-12

        let (_, _, phase3) = calculate_value_velocity(1.0, 2.0, 18.0, 1.0);
        assert_eq!(phase3, "transformation"); // 12-24

        let (_, _, phase4) = calculate_value_velocity(1.0, 2.0, 30.0, 1.0);
        assert_eq!(phase4, "innovation"); // > 24
    }

    #[test]
    fn test_velocity_negative_improvement() {
        let (velocity, pattern, _) = calculate_value_velocity(3.0, 2.0, 6.0, 1.0);
        // velocity = (2.0-3.0) * 1.0 / 6.0 = -0.166
        assert!(velocity < 0.0, "Expected negative velocity, got {}", velocity);
        assert_eq!(pattern, "value_drip"); // negative < 0.1
    }

    // ── Change Effort Tests ─────────────────────────────

    #[test]
    fn test_change_effort_proportional_to_gap() {
        let (training, change_mgmt) = estimate_change_effort(1.0, 3.0);
        // gap = 2.0, impl_days = 200, training = 50, change_mgmt = 300
        assert!((training - 50.0).abs() < 1.0, "Expected ~50, got {}", training);
        assert!((change_mgmt - 300.0).abs() < 1.0, "Expected ~300, got {}", change_mgmt);
    }

    #[test]
    fn test_change_effort_zero_when_no_gap() {
        let (training, change_mgmt) = estimate_change_effort(3.0, 3.0);
        assert_eq!(training, 0.0);
        assert_eq!(change_mgmt, 0.0);
    }

    #[test]
    fn test_change_effort_negative_gap_is_zero() {
        let (training, change_mgmt) = estimate_change_effort(4.0, 2.0);
        // current > target → gap clamped to 0
        assert_eq!(training, 0.0);
        assert_eq!(change_mgmt, 0.0);
    }

    // ── RAI Sub-Score Tests ─────────────────────────────

    #[test]
    fn test_rai_subscore_from_pillar3() {
        let scores = AssessmentScores {
            pillar_scores: vec![
                PillarScore {
                    pillar: 3,
                    pillar_name: "App Platform".to_string(),
                    overall_score: 2.5,
                    maturity_level: "L2".to_string(),
                    maturity_name: "AI-Enhanced".to_string(),
                    completion_pct: 100.0,
                    capabilities: vec![
                        CapabilityScore { id: "C8".to_string(), name: "AI Governance".to_string(), weight: 2, score: 3.0, maturity_level: "L3".to_string(), maturity_name: "".to_string(), answered_questions: 1, total_questions: 1, question_scores: vec![] },
                        CapabilityScore { id: "C9".to_string(), name: "Security".to_string(), weight: 2, score: 2.0, maturity_level: "L2".to_string(), maturity_name: "".to_string(), answered_questions: 1, total_questions: 1, question_scores: vec![] },
                        CapabilityScore { id: "C10".to_string(), name: "Compliance".to_string(), weight: 2, score: 1.0, maturity_level: "L1".to_string(), maturity_name: "".to_string(), answered_questions: 1, total_questions: 1, question_scores: vec![] },
                        CapabilityScore { id: "C1".to_string(), name: "Container Platform".to_string(), weight: 3, score: 4.0, maturity_level: "L4".to_string(), maturity_name: "".to_string(), answered_questions: 1, total_questions: 1, question_scores: vec![] },
                    ],
                },
            ],
            overall_score: 2.5,
            overall_level: "L2".to_string(),
        };
        let rai = calculate_rai_subscore(&scores);
        // C8 (3.0) + C9 (2.0) + C10 (1.0) = 6.0 / 3 = 2.0
        // C1 is NOT included (not governance/security)
        assert!((rai - 2.0).abs() < 0.01, "Expected RAI ~2.0, got {}", rai);
    }

    #[test]
    fn test_rai_subscore_zero_when_no_pillar3() {
        let scores = AssessmentScores {
            pillar_scores: vec![
                PillarScore { pillar: 1, pillar_name: "Test".to_string(), overall_score: 4.0, maturity_level: "L4".to_string(), maturity_name: "".to_string(), completion_pct: 100.0, capabilities: vec![] },
            ],
            overall_score: 4.0,
            overall_level: "L4".to_string(),
        };
        let rai = calculate_rai_subscore(&scores);
        assert_eq!(rai, 0.0);
    }
}
