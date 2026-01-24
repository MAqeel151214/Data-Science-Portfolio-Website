export const CASE_STUDIES = [
  {
    slug: "urban-mobility-dash",
    title: "Urban Mobility Insights Dashboard",
    subtitle: "Citywide trip data distilled into levers planners can actually use.",
    date: "2025-04-08",
    featured: true,
    tags: ["Mobility", "Visualization", "Analytics"],
    hook: {
      roiHeadline: "12% faster peak-hour routes",
      metrics: [
        { label: "Route time", value: "-12%" },
        { label: "Coverage", value: "+3 new zones" },
        { label: "Pilot timeline", value: "5 weeks" },
      ],
    },
    technicalStrategy: {
      summary:
        "Unified GTFS feeds, ride-share pings, and road sensors into a tidy layer, then built scenario views for planners and ops teams.",
      decisions: [
        { label: "Pipelines", value: "Daily dbt + quality gates" },
        { label: "Modeling", value: "Speed profiles by corridor + time" },
        { label: "UX", value: "Scenario sliders with shareable links" },
      ],
    },
    sections: [
      {
        id: "hook",
        title: "Why it mattered",
        eyebrow: "Business impact",
        body: [
          "The city knew congestion was getting worse but lacked a single source of truth for where to intervene.",
          "By shipping a scenario-ready dashboard, planners could test bus-only lanes and signal timing without waiting for monthly reports.",
        ],
      },
      {
        id: "strategy",
        title: "Data and modeling",
        eyebrow: "Technical path",
        body: [
          "Standardized GTFS snapshots and telemetry into corridor-level speed curves, smoothing outliers with robust stats.",
          "Built segment-level travel time estimates and exposed them via a lightweight API for the dashboard and notebooks.",
        ],
        code: {
          language: "python",
          title: "Speed profile sketch",
          snippet:
            "# pseudo-code\nfor corridor in corridors:\n  speeds = clean_speed_samples(corridor.pings)\n  profile[corridor.id] = fit_hourly_curve(speeds)\n\n# share as tidy data for downstream viz\nwrite_parquet(profile, 's3://mobility/speed_profiles')",
        },
      },
      {
        id: "demo",
        title: "What we shipped",
        eyebrow: "Visualization",
        body: [
          "Interactive map + chart views to compare routes under different lane and signal options.",
          "KPIs (travel time, coverage, equity) are pinned to every scenario for quick decision memos.",
        ],
      },
    ],
  },
  {
    slug: "supply-chain-simulator",
    title: "Supply Chain Scenario Simulator",
    subtitle: "Stress-tests inventory and logistics decisions before they hit the warehouse floor.",
    date: "2025-01-19",
    featured: true,
    tags: ["Optimization", "Simulation", "Ops"],
    hook: {
      roiHeadline: "8% lower stockouts at pilot sites",
      metrics: [
        { label: "Stockouts", value: "-8%" },
        { label: "Carrying cost", value: "-4%" },
        { label: "Lead time", value: "-1.2 days" },
      ],
    },
    technicalStrategy: {
      summary:
        "Blended historical demand with supplier reliability scores to simulate reorder policies and what-if disruptions.",
      decisions: [
        { label: "Engine", value: "Discrete-event sim + heuristics" },
        { label: "Risk", value: "Supplier reliability + lane delays" },
        { label: "Serving", value: "Notebook + dashboard sidecar" },
      ],
    },
    sections: [
      {
        id: "hook",
        title: "The decision",
        body: [
          "Ops leaders needed evidence for which suppliers to dual-source and how to size safety stock by lane.",
          "We built a simulator that made the trade-offs explicit before placing purchase orders.",
        ],
      },
      {
        id: "strategy",
        title: "How it worked",
        body: [
          "Parameterized every lane with demand variance, supplier reliability, and transportation delays.",
          "Ran thousands of trials per policy and surfaced a short list of candidate playbooks for planners.",
        ],
      },
    ],
  },
  {
    slug: "renewable-demand-lab",
    title: "Renewable Demand Forecast Lab",
    subtitle: "Forecasting clean energy demand with transparent assumptions and fast iteration.",
    date: "2024-11-02",
    featured: true,
    tags: ["Time series", "Energy", "MLOps"],
    hook: {
      roiHeadline: "Better procurement timing",
      metrics: [
        { label: "MAPE", value: "-16%" },
        { label: "Retrain cadence", value: "Weekly" },
        { label: "Regions", value: "5" },
      ],
    },
    technicalStrategy: {
      summary:
        "Tested classical baselines and gradient models, then wrapped the winner in a scheduled training + evaluation loop.",
      decisions: [
        { label: "Validation", value: "Rolling windows w/ holidays" },
        { label: "Monitoring", value: "Error bands + drift alerts" },
        { label: "Outputs", value: "Scenario CSVs + chart share links" },
      ],
    },
    sections: [
      {
        id: "hook",
        title: "Why forecasting mattered",
        body: [
          "Procurement teams needed clear ranges for renewable credits and storage planning.",
          "The lab turned weekly updates into a consistent contract negotiation input.",
        ],
      },
      {
        id: "strategy",
        title: "Modeling approach",
        body: [
          "Started with prophet/ETS baselines, then moved to gradient models with weather regressors.",
          "Every run produced diff-able artifacts so finance could compare scenarios week over week.",
        ],
      },
    ],
  },
];

export function getCaseStudyBySlug(slug) {
  return CASE_STUDIES.find((c) => c.slug === slug);
}

export function getFeaturedCaseStudies() {
  return CASE_STUDIES.filter((c) => c.featured).slice(0, 3);
}
