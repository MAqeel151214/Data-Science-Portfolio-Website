export type CaseStudySection = {
  id: string;
  title: string;
  eyebrow?: string;
  body: string[];
  code?: {
    language: string;
    title?: string;
    snippet: string;
  };
};

export type CaseStudy = {
  slug: string;
  title: string;
  subtitle: string;
  date: string;
  featured?: boolean;
  tags: string[];
  hook: {
    roiHeadline: string;
    metrics: Array<{ label: string; value: string }>;
  };
  technicalStrategy: {
    summary: string;
    decisions: Array<{ label: string; value: string }>;
  };
  sections: CaseStudySection[];
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "retention-forecast",
    title: "Retention Forecasting for Subscription Revenue",
    subtitle: "From noisy event logs to a forecast that finance trusted—and acted on.",
    date: "2025-10-03",
    featured: true,
    tags: ["Time series", "Cohorts", "MLOps"],
    hook: {
      roiHeadline: "+3.1% net revenue retention",
      metrics: [
        { label: "NRR lift", value: "+3.1%" },
        { label: "Forecast error", value: "-18%" },
        { label: "Time to insight", value: "2 days" },
      ],
    },
    technicalStrategy: {
      summary:
        "Modeled retention as a cohort survival process, then blended with revenue expansion assumptions to produce scenario-ready forecasts.",
      decisions: [
        { label: "Model", value: "Hierarchical survival / cohort model" },
        { label: "Validation", value: "Backtests across 12 rolling windows" },
        { label: "Serving", value: "Daily batch + versioned artifacts" },
      ],
    },
    sections: [
      {
        id: "hook",
        title: "Hook: the business ROI",
        eyebrow: "Business impact",
        body: [
          "Forecasts were inconsistent across Finance and Data, causing planning cycles to stall.",
          "We built a cohort-first model that produced defensible scenarios (base/upside/downside) and a shared definition of retention.",
        ],
      },
      {
        id: "strategy",
        title: "Technical strategy",
        eyebrow: "Engineering rigor",
        body: [
          "We treated retention as survival, not just churn classification, so Finance could reason about time horizons.",
          "We prioritized interpretability: each parameter mapped to a business lever (activation, engagement, expansion).",
        ],
        code: {
          language: "python",
          title: "Cohort survival sketch",
          snippet:
            "# pseudo-code\n# fit survival curves per cohort, partial pooling across segments\nfor cohort in cohorts:\n  y = cohort_retained_over_time(cohort)\n  model.fit(y, priors=hierarchical_priors)\n\nscenarios = simulate_revenue(model, assumptions={\"expansion\": [0.9, 1.0, 1.1]})",
        },
      },
      {
        id: "demo",
        title: "Interactive demo",
        eyebrow: "Visualization",
        body: [
          "This area is intentionally reserved for a future D3/Recharts module (cohort curves, scenario sliders, uncertainty bands).",
        ],
      },
    ],
  },
  {
    slug: "fraud-triage",
    title: "Fraud Triage Ranking System",
    subtitle: "A ranking model that reduced analyst load without increasing risk.",
    date: "2025-07-18",
    featured: true,
    tags: ["Ranking", "Calibration", "Human-in-the-loop"],
    hook: {
      roiHeadline: "-22% analyst hours",
      metrics: [
        { label: "Analyst hours", value: "-22%" },
        { label: "Recall @ fixed FP", value: "+9%" },
        { label: "SLA", value: "< 10 min" },
      ],
    },
    technicalStrategy: {
      summary:
        "Built a calibrated ranking pipeline with guardrails, then integrated it into a queue-based workflow with feedback loops.",
      decisions: [
        { label: "Objective", value: "Business-weighted ranking metric" },
        { label: "Monitoring", value: "Drift + label delay aware" },
        { label: "Rollout", value: "Shadow → gated → full" },
      ],
    },
    sections: [
      {
        id: "hook",
        title: "Hook: business impact",
        body: [
          "False positives were expensive, but false negatives were existential. We needed triage, not brute force.",
        ],
      },
      {
        id: "strategy",
        title: "Technical strategy",
        body: [
          "We framed the task as ranking with calibrated scores and explicit cost trade-offs.",
          "A human-in-the-loop loop closed the gap between model output and enforcement decisions.",
        ],
      },
    ],
  },
  {
    slug: "llm-eval-harness",
    title: "LLM Evaluation Harness for Internal Assistants",
    subtitle: "A reproducible benchmark suite to stop arguing and start shipping.",
    date: "2025-11-22",
    featured: true,
    tags: ["LLMs", "Evaluation", "Tooling"],
    hook: {
      roiHeadline: "Faster iteration cycles",
      metrics: [
        { label: "Eval runtime", value: "~6 min" },
        { label: "Test cases", value: "120" },
        { label: "Teams", value: "4" },
      ],
    },
    technicalStrategy: {
      summary:
        "Created a versioned dataset + runner with deterministic prompts and structured outputs for apples-to-apples comparisons.",
      decisions: [
        { label: "Outputs", value: "JSON schema validation" },
        { label: "Scoring", value: "Hybrid: rules + LLM judge" },
        { label: "CI", value: "Gate regressions" },
      ],
    },
    sections: [
      {
        id: "hook",
        title: "Hook: why evaluation mattered",
        body: [
          "Without a benchmark, every model change was opinion-driven. We needed a shared truth.",
        ],
      },
      {
        id: "strategy",
        title: "Technical strategy",
        body: [
          "We standardized prompts, schemas, and scoring so results were diffable and reproducible.",
        ],
      },
    ],
  },
];

export function getCaseStudyBySlug(slug: string) {
  return CASE_STUDIES.find((c) => c.slug === slug);
}

export function getFeaturedCaseStudies() {
  return CASE_STUDIES.filter((c) => c.featured).slice(0, 3);
}
