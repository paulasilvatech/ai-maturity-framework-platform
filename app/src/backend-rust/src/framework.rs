use std::collections::BTreeMap;
use std::fs;
use std::sync::RwLock;

use anyhow::Result;
use serde_json::Value;

use crate::models::{CapabilityReference, MaturityLevelEntry, PillarReference, QuestionLevelEntry, QuestionReference, Strategy, StrategyImpact};

pub struct FrameworkData {
    inner: RwLock<Value>,
}

impl FrameworkData {
    pub fn from_value(json: Value) -> Self {
        Self { inner: RwLock::new(json) }
    }

    pub fn load(path: &str) -> Result<Self> {
        let raw = fs::read_to_string(path)?;
        let json: Value = serde_json::from_str(&raw)?;
        Ok(Self { inner: RwLock::new(json) })
    }

    pub fn raw(&self) -> std::sync::RwLockReadGuard<'_, Value> {
        self.inner.read().unwrap()
    }

    pub fn reload(&self, path: &str) -> Result<()> {
        let raw = fs::read_to_string(path)?;
        let json: Value = serde_json::from_str(&raw)?;
        let mut guard = self.inner.write().unwrap();
        *guard = json;
        Ok(())
    }

    pub fn maturity_levels(&self) -> Vec<MaturityLevelEntry> {
        let raw = self.raw();
        let mut out = Vec::new();
        if let Some(levels) = raw.get("maturity_levels").and_then(|v| v.as_object()) {
            for id in ["L0", "L1", "L2", "L3", "L4"] {
                if let Some(item) = levels.get(id) {
                    out.push(MaturityLevelEntry {
                        id: id.to_string(),
                        name: item.get("name").and_then(|v| v.as_str()).unwrap_or("").to_string(),
                        description: item.get("description").and_then(|v| v.as_str()).unwrap_or("").to_string(),
                        ai_adoption: item.get("range").and_then(|v| v.as_str()).unwrap_or("").to_string(),
                    });
                }
            }
        }
        out
    }

    pub fn pillar_references(&self) -> Vec<PillarReference> {
        let raw = self.raw();
        let mut by_pillar: BTreeMap<i32, PillarReference> = BTreeMap::new();

        if let Some(root) = raw.as_object() {
            for (key, value) in root {
                if !key.starts_with("pillar_") {
                    continue;
                }

                let pillar_num = key.trim_start_matches("pillar_").parse::<i32>().unwrap_or(0);
                if pillar_num == 0 {
                    continue;
                }

                let pillar_name = value
                    .get("name")
                    .and_then(|v| v.as_str())
                    .unwrap_or("")
                    .to_string();

                let mut capabilities = Vec::new();
                if let Some(caps) = value.get("capabilities").and_then(|v| v.as_object()) {
                    for (cap_id, cap_value) in caps {
                        let question_count = cap_value
                            .get("questions")
                            .and_then(|v| v.as_object())
                            .map(|q| q.len() as i32)
                            .unwrap_or(0);

                        capabilities.push(CapabilityReference {
                            id: cap_id.to_string(),
                            name: cap_value.get("name").and_then(|v| v.as_str()).unwrap_or("").to_string(),
                            weight: cap_value.get("weight").and_then(|v| v.as_i64()).unwrap_or(2) as i32,
                            has_questions: question_count > 0,
                            question_count,
                        });
                    }
                }

                capabilities.sort_by(|a, b| a.id.cmp(&b.id));

                by_pillar.insert(
                    pillar_num,
                    PillarReference {
                        pillar: pillar_num,
                        name: pillar_name,
                        capabilities,
                    },
                );
            }
        }

        by_pillar.into_values().collect()
    }

    pub fn strategies(&self) -> Vec<Strategy> {
        let raw = self.raw();

        // Try to load from JSON first
        if let Some(strategies_obj) = raw.get("strategies").and_then(|v| v.as_object()) {
            let mut result = Vec::new();
            for (sid, sdata) in strategies_obj {
                let primary_pillars = sdata
                    .get("primary_pillars")
                    .and_then(|v| v.as_array())
                    .map(|arr| arr.iter().filter_map(|v| v.as_str().map(|s| s.to_string())).collect())
                    .unwrap_or_default();

                let trigger_conditions = sdata
                    .get("trigger_conditions")
                    .and_then(|v| v.as_array())
                    .map(|arr| arr.iter().filter_map(|v| v.as_str().map(|s| s.to_string())).collect())
                    .unwrap_or_default();

                let capabilities_impacted = sdata
                    .get("capabilities_impacted")
                    .and_then(|v| v.as_array())
                    .map(|arr| {
                        arr.iter()
                            .map(|item| StrategyImpact {
                                pillar: item.get("pillar").and_then(|v| v.as_str()).unwrap_or("").to_string(),
                                capabilities: item
                                    .get("capabilities")
                                    .and_then(|v| v.as_array())
                                    .map(|caps| caps.iter().filter_map(|c| c.as_str().map(|s| s.to_string())).collect())
                                    .unwrap_or_default(),
                            })
                            .collect()
                    })
                    .unwrap_or_default();

                result.push(Strategy {
                    id: sid.clone(),
                    name: sdata.get("name").and_then(|v| v.as_str()).unwrap_or("").to_string(),
                    color: sdata.get("color").and_then(|v| v.as_str()).unwrap_or("#888888").to_string(),
                    primary_pillars,
                    key_outcome: sdata.get("key_outcome").and_then(|v| v.as_str()).unwrap_or("").to_string(),
                    trigger_conditions,
                    capabilities_impacted,
                });
            }
            result.sort_by(|a, b| a.id.cmp(&b.id));
            if !result.is_empty() {
                return result;
            }
        }

        // Fallback to hardcoded list if JSON has no strategies key
        Self::hardcoded_strategies()
    }

    fn hardcoded_strategies() -> Vec<Strategy> {
        vec![
            Strategy {
                id: "S1".to_string(),
                name: "GitHub Platform Migration".to_string(),
                color: "#1f77b4".to_string(),
                primary_pillars: vec!["P1".to_string(), "P2".to_string()],
                key_outcome: "Land GitHub + GHAS".to_string(),
                trigger_conditions: vec!["Azure DevOps-heavy estate".to_string()],
                capabilities_impacted: vec![
                    StrategyImpact { pillar: "P1".to_string(), capabilities: vec!["C1".to_string(), "C4".to_string()] },
                    StrategyImpact { pillar: "P2".to_string(), capabilities: vec!["C1".to_string(), "C5".to_string()] },
                ],
            },
            Strategy {
                id: "S2".to_string(),
                name: "Foundry + SRE Integration".to_string(),
                color: "#ff7f0e".to_string(),
                primary_pillars: vec!["P2".to_string(), "P3".to_string()],
                key_outcome: "Enable AI Agents".to_string(),
                trigger_conditions: vec!["Need AI app reliability".to_string()],
                capabilities_impacted: vec![
                    StrategyImpact { pillar: "P2".to_string(), capabilities: vec!["C6".to_string(), "C8".to_string()] },
                    StrategyImpact { pillar: "P3".to_string(), capabilities: vec!["C7".to_string(), "C10".to_string()] },
                ],
            },
            Strategy {
                id: "S3".to_string(),
                name: "App Modernization (Three Horizons)".to_string(),
                color: "#2ca02c".to_string(),
                primary_pillars: vec!["P3".to_string()],
                key_outcome: "Platform Engineering".to_string(),
                trigger_conditions: vec!["Legacy monolith modernization".to_string()],
                capabilities_impacted: vec![
                    StrategyImpact { pillar: "P3".to_string(), capabilities: vec!["C1".to_string(), "C2".to_string(), "C3".to_string()] },
                ],
            },
            Strategy {
                id: "S4".to_string(),
                name: "AI Apps Development".to_string(),
                color: "#d62728".to_string(),
                primary_pillars: vec!["P3".to_string()],
                key_outcome: "Build AI Applications".to_string(),
                trigger_conditions: vec!["RAG/agentic product roadmap".to_string()],
                capabilities_impacted: vec![
                    StrategyImpact { pillar: "P3".to_string(), capabilities: vec!["C7".to_string(), "C8".to_string(), "C10".to_string()] },
                ],
            },
            Strategy {
                id: "S5".to_string(),
                name: "GHCP Acceleration".to_string(),
                color: "#9467bd".to_string(),
                primary_pillars: vec!["P1".to_string()],
                key_outcome: "Expand Copilot seats".to_string(),
                trigger_conditions: vec!["Low Copilot seat penetration".to_string()],
                capabilities_impacted: vec![
                    StrategyImpact { pillar: "P1".to_string(), capabilities: vec!["C1".to_string(), "C2".to_string(), "C6".to_string()] },
                ],
            },
            Strategy {
                id: "S6".to_string(),
                name: "Agentic Activation".to_string(),
                color: "#8c564b".to_string(),
                primary_pillars: vec!["P1".to_string(), "P2".to_string()],
                key_outcome: "Activate PRU & Coding Agents".to_string(),
                trigger_conditions: vec!["Need engineering automation".to_string()],
                capabilities_impacted: vec![
                    StrategyImpact { pillar: "P1".to_string(), capabilities: vec!["C1".to_string(), "C3".to_string()] },
                    StrategyImpact { pillar: "P2".to_string(), capabilities: vec!["C1".to_string(), "C4".to_string()] },
                ],
            },
            Strategy {
                id: "S7".to_string(),
                name: "Security & Governance".to_string(),
                color: "#e377c2".to_string(),
                primary_pillars: vec!["P2".to_string(), "P3".to_string()],
                key_outcome: "Code-to-Cloud Security + AI Governance".to_string(),
                trigger_conditions: vec!["Compliance/security gaps".to_string()],
                capabilities_impacted: vec![
                    StrategyImpact { pillar: "P2".to_string(), capabilities: vec!["C2".to_string(), "C5".to_string(), "C10".to_string()] },
                    StrategyImpact { pillar: "P3".to_string(), capabilities: vec!["C6".to_string(), "C9".to_string()] },
                ],
            },
        ]
    }

    pub fn capability_questions(&self, pillar: i32, capability: &str) -> Vec<QuestionReference> {
        let pillar_key = format!("pillar_{}", pillar);
        let raw = self.raw();
        let questions_obj = raw
            .get(&pillar_key)
            .and_then(|v| v.get("capabilities"))
            .and_then(|v| v.get(capability))
            .and_then(|v| v.get("questions"))
            .and_then(|v| v.as_object())
            .cloned()
            .unwrap_or_default();

        let mut result = Vec::new();
        for (q_id, q_data) in &questions_obj {
            let levels_obj = q_data.get("levels").and_then(|v| v.as_object()).cloned().unwrap_or_default();
            let mut levels = Vec::new();
            for lid in ["L0", "L1", "L2", "L3", "L4"] {
                if let Some(lv) = levels_obj.get(lid) {
                    levels.push(QuestionLevelEntry {
                        level: lid.to_string(),
                        threshold: lv.get("threshold").and_then(|v| v.as_str()).unwrap_or("").to_string(),
                        description: lv.get("description").and_then(|v| v.as_str()).unwrap_or("").to_string(),
                    });
                }
            }

            result.push(QuestionReference {
                id: q_id.clone(),
                question: q_data.get("question").and_then(|v| v.as_str()).unwrap_or("").to_string(),
                weight: q_data.get("weight").and_then(|v| v.as_f64()).unwrap_or(1.0),
                unit: q_data.get("unit").and_then(|v| v.as_str()).unwrap_or("maturity_scale").to_string(),
                kpi: q_data.get("kpi").and_then(|v| v.as_str()).unwrap_or("").to_string(),
                evidence: q_data.get("evidence").and_then(|v| v.as_str()).unwrap_or("").to_string(),
                pe: q_data.get("pe").and_then(|v| v.as_bool()).unwrap_or(false),
                levels,
            });
        }

        result.sort_by(|a, b| a.id.cmp(&b.id));
        result
    }

    pub fn maturity_name_for_score(&self, score: f64) -> (String, String) {
        if score >= 3.5 {
            return ("L4".to_string(), "Agentic/Autonomous".to_string());
        }
        if score >= 2.5 {
            return ("L3".to_string(), "AI-Optimized".to_string());
        }
        if score >= 1.5 {
            return ("L2".to_string(), "AI-Enhanced".to_string());
        }
        if score >= 0.5 {
            return ("L1".to_string(), "AI-Assisted".to_string());
        }
        ("L0".to_string(), "Traditional".to_string())
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    fn test_framework() -> FrameworkData {
        let json = serde_json::json!({
            "metadata": { "version": "1.0", "total_questions": 6 },
            "maturity_levels": {
                "L0": { "name": "Traditional", "range": "0.0-0.4", "description": "No AI" },
                "L1": { "name": "AI-Assisted", "range": "0.5-1.4", "description": "Piloting" },
                "L2": { "name": "AI-Enhanced", "range": "1.5-2.4", "description": "Significant" },
                "L3": { "name": "AI-Optimized", "range": "2.5-3.4", "description": "Advanced" },
                "L4": { "name": "Agentic", "range": "3.5-4.0", "description": "Autonomous" }
            },
            "question_weights": { "high": 1.0, "medium": 0.8, "low": 0.5 },
            "pillar_1": {
                "name": "Developer Productivity",
                "capabilities": {
                    "C1": { "name": "AI Coding", "weight": 3, "questions": {
                        "P1-C1-Q1": { "question": "What %?", "weight": 1.0, "unit": "percentage", "pe": true, "levels": {} },
                        "P1-C1-Q2": { "question": "How many?", "weight": 0.8, "unit": "count", "pe": false, "levels": {} }
                    }},
                    "C2": { "name": "Testing", "weight": 2, "questions": {
                        "P1-C2-Q1": { "question": "Coverage?", "weight": 1.0, "unit": "percentage", "pe": true, "levels": {} }
                    }}
                }
            },
            "pillar_2": {
                "name": "DevOps Lifecycle",
                "capabilities": {
                    "C1": { "name": "CI/CD", "weight": 3, "questions": {
                        "P2-C1-Q1": { "question": "Frequency?", "weight": 1.0, "unit": "count", "pe": false, "levels": {} }
                    }}
                }
            },
            "strategies": {
                "S1": { "name": "GitHub Platform", "primaryPillars": ["P1", "P2"], "keyOutcome": "Land GitHub" },
                "S2": { "name": "Foundry + SRE", "primaryPillars": ["P2", "P3"], "keyOutcome": "Enable AI Agents" }
            }
        });
        FrameworkData::from_value(json)
    }

    #[test]
    fn test_framework_loads_maturity_levels() {
        let fw = test_framework();
        let levels = fw.maturity_levels();
        assert_eq!(levels.len(), 5);
        assert_eq!(levels[0].id, "L0");
        assert_eq!(levels[0].name, "Traditional");
        assert_eq!(levels[4].id, "L4");
        assert_eq!(levels[4].name, "Agentic");
    }

    #[test]
    fn test_framework_loads_pillar_references() {
        let fw = test_framework();
        let pillars = fw.pillar_references();
        assert_eq!(pillars.len(), 2); // pillar_1 + pillar_2
        assert_eq!(pillars[0].pillar, 1);
        assert_eq!(pillars[0].name, "Developer Productivity");
        assert_eq!(pillars[0].capabilities.len(), 2); // C1 + C2
        assert_eq!(pillars[1].pillar, 2);
        assert_eq!(pillars[1].capabilities.len(), 1); // C1
    }

    #[test]
    fn test_framework_capability_weights() {
        let fw = test_framework();
        let pillars = fw.pillar_references();
        let p1 = &pillars[0];
        let c1 = p1.capabilities.iter().find(|c| c.id == "C1").unwrap();
        assert_eq!(c1.weight, 3);
        assert_eq!(c1.question_count, 2); // P1-C1-Q1 + P1-C1-Q2
    }

    #[test]
    fn test_framework_question_references() {
        let fw = test_framework();
        let questions = fw.capability_questions(1, "C1");
        assert_eq!(questions.len(), 2);
        assert!(questions.iter().any(|q| q.id == "P1-C1-Q1"));
        assert!(questions.iter().any(|q| q.id == "P1-C1-Q2"));
    }

    #[test]
    fn test_framework_strategies() {
        let fw = test_framework();
        let strategies = fw.strategies();
        assert_eq!(strategies.len(), 2);
        assert_eq!(strategies[0].id, "S1");
        assert_eq!(strategies[0].name, "GitHub Platform");
    }

    #[test]
    fn test_maturity_name_boundaries() {
        let fw = test_framework();
        assert_eq!(fw.maturity_name_for_score(0.0).0, "L0");
        assert_eq!(fw.maturity_name_for_score(0.4).0, "L0");
        assert_eq!(fw.maturity_name_for_score(0.5).0, "L1");
        assert_eq!(fw.maturity_name_for_score(1.4).0, "L1");
        assert_eq!(fw.maturity_name_for_score(1.5).0, "L2");
        assert_eq!(fw.maturity_name_for_score(2.5).0, "L3");
        assert_eq!(fw.maturity_name_for_score(3.5).0, "L4");
        assert_eq!(fw.maturity_name_for_score(4.0).0, "L4");
    }

    #[test]
    fn test_framework_pe_flag_on_questions() {
        let fw = test_framework();
        let raw = fw.raw();
        let q1 = raw.get("pillar_1").unwrap().get("capabilities").unwrap()
            .get("C1").unwrap().get("questions").unwrap().get("P1-C1-Q1").unwrap();
        assert_eq!(q1.get("pe").and_then(|v| v.as_bool()), Some(true));
        let q2 = raw.get("pillar_1").unwrap().get("capabilities").unwrap()
            .get("C1").unwrap().get("questions").unwrap().get("P1-C1-Q2").unwrap();
        assert_eq!(q2.get("pe").and_then(|v| v.as_bool()), Some(false));
    }
}
