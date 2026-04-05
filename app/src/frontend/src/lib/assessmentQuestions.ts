// Types inlined from deleted lib/types.ts
interface Question {
  id: string;
  text: string;
  type: "radio" | "checkbox" | "text" | "textarea" | "select" | "maturity" | "number";
  unit?: string;
  options?: string[];
  levels?: { id: "L0" | "L1" | "L2" | "L3" | "L4"; name: string; desc: string }[];
  mandatory?: boolean;
  placeholder?: string;
  description?: string;
  weight: number;
  scoreMapping?: Record<string, number>;
  optionTooltips?: Record<string, string>;
}

interface Section {
  id: string;
  title: string;
  description?: string;
  questions: Question[];
  capabilityId?: string;
}

interface PillarData {
  id: string;
  title: string;
  sections: Section[];
}

const MATURITY_LEVELS: { id: "L0" | "L1" | "L2" | "L3" | "L4"; name: string; desc: string }[] = [
  { id: "L0", name: "Traditional", desc: "Manual processes, no AI tools, siloed teams" },
  { id: "L1", name: "AI-Assisted", desc: "Pilots underway (<20% adoption), basic automation" },
  { id: "L2", name: "AI-Enhanced", desc: "Scaled adoption (50%+), comprehensive automation" },
  { id: "L3", name: "AI-Optimized", desc: "Wide adoption (75%+), AI agents for complex tasks" },
  { id: "L4", name: "Agentic", desc: "Full integration (90%+), multi-agent, self-healing" },
];

export const PILLAR_QUESTIONS: Record<string, PillarData> = {
  p1: {
    id: "p1",
    title: "Developer Productivity",
    sections: [
      {
        id: "cap_1_1",
        title: "Capability 1.1 — AI Coding Assistants and GitHub Copilot",
        capabilityId: "1.1",
        questions: [
          {
            id: "q1_1_1",
            text: "What percentage of developers actively use GitHub Copilot?",
            type: "radio",
            options: ["0%", "<25%", "25–50%", "50–75%", ">75%"],
            weight: 1.0,
            scoreMapping: { "0%": 0, "<25%": 1, "25–50%": 2, "50–75%": 3, ">75%": 4 },
            mandatory: true
          },
          {
            id: "q1_1_2",
            text: "How is Copilot usage measured and tracked?",
            type: "maturity",
            levels: MATURITY_LEVELS,
            weight: 0.3,
            mandatory: true
          },
          {
            id: "q1_1_3",
            text: "What is the average acceptance rate of Copilot suggestions?",
            type: "radio",
            options: ["<10%", "10–20%", "20–30%", "30–40%", ">40%"],
            weight: 0.8,
            scoreMapping: { "<10%": 0, "10–20%": 1, "20–30%": 2, "30–40%": 3, ">40%": 4 },
            mandatory: true
          }
        ]
      },
      {
        id: "cap_1_2",
        title: "Capability 1.2 — Development Environment Standardization",
        capabilityId: "1.2",
        questions: [
          {
            id: "q1_2_1",
            text: "Are standardized development environments provided?",
            type: "radio",
            options: ["No", "Planned", "Partial", "Yes"],
            weight: 1.0,
            scoreMapping: { "No": 0, "Planned": 1, "Partial": 2, "Yes": 4 },
            mandatory: true
          }
        ]
      },
      {
        id: "cap_1_7",
        title: "Capability 1.7 — Onboarding & Time to Productivity",
        capabilityId: "1.7",
        questions: [
          {
            id: "q1_7_1",
            text: "How quickly can a new developer start coding?",
            type: "radio",
            options: [
              "> 1 month", "2-4 weeks", "1-2 weeks", "3-5 days", "1-2 days",
              "4-8 hours", "2-4 hours", "1-2 hours", "30-60 min", "15-30 min",
              "5-15 min", "< 5 min"
            ],
            weight: 1.0,
            scoreMapping: {
              "> 1 month": 0, "2-4 weeks": 0.2, "1-2 weeks": 0.5, "3-5 days": 1,
              "1-2 days": 2, "4-8 hours": 3, "2-4 hours": 3.3, "1-2 hours": 3.6,
              "30-60 min": 3.8, "15-30 min": 3.9, "5-15 min": 3.95, "< 5 min": 4
            },
            optionTooltips: {
              "> 1 month": "Traditional onboarding with manual setup and no automation.",
              "2-4 weeks": "Standard process but lacks automation.",
              "1-2 weeks": "Partially automated onboarding.",
              "3-5 days": "Improved onboarding with some automated scripts.",
              "1-2 days": "Good automation. Standardized dev environments partially used.",
              "4-8 hours": "High maturity. Automated setup scripts or pre-configured cloud environments.",
              "2-4 hours": "Advanced automation. Standardized cloud-based dev environments.",
              "1-2 hours": "Near-instant productivity. Automated provisioning of all required tools.",
              "30-60 min": "Exceptional maturity. Instant environment provisioning.",
              "15-30 min": "Highly optimized. AI agents handle all configuration.",
              "5-15 min": "Elite performance. Fully automated, instant-on environments.",
              "< 5 min": "Agentic maturity. Instant, self-healing environments."
            },
            mandatory: true
          },
          {
            id: "q1_7_2",
            text: "Current average onboarding time",
            type: "number",
            unit: "days",
            placeholder: "e.g. 5",
            weight: 0.2,
            mandatory: false
          }
        ]
      }
    ]
  },
  p2: {
    id: "p2",
    title: "DevOps Lifecycle",
    sections: [
      {
        id: "cap_2_1",
        title: "Capability 2.1 — CI/CD Pipeline Automation",
        capabilityId: "2.1",
        questions: [
          {
            id: "q2_1_1",
            text: "How automated is your CI/CD pipeline?",
            type: "maturity",
            levels: MATURITY_LEVELS,
            weight: 1.0,
            mandatory: true
          },
          {
            id: "q2_1_2",
            text: "What is the average build time?",
            type: "radio",
            options: [">1 hour", "30–60 min", "15–30 min", "5–15 min", "<5 min"],
            weight: 0.5,
            scoreMapping: { ">1 hour": 0, "30–60 min": 1, "15–30 min": 2, "5–15 min": 3, "<5 min": 4 },
            mandatory: true
          }
        ]
      }
    ]
  },
  p3: {
    id: "p3",
    title: "Application Platform",
    sections: [
      {
        id: "cap_3_1",
        title: "Capability 3.1 — Cloud Architecture and Infrastructure",
        capabilityId: "3.1",
        questions: [
          {
            id: "q3_1_1",
            text: "How mature is your cloud architecture?",
            type: "maturity",
            levels: MATURITY_LEVELS,
            weight: 1.0,
            mandatory: true
          },
          {
            id: "q3_1_2",
            text: "What percentage of applications are containerized?",
            type: "radio",
            options: ["0%", "<25%", "25–50%", "50–75%", ">75%"],
            weight: 0.8,
            scoreMapping: { "0%": 0, "<25%": 1, "25–50%": 2, "50–75%": 3, ">75%": 4 },
            mandatory: true
          }
        ]
      }
    ]
  }
};
