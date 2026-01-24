import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const HIGHLIGHTS = [
  {
    title: "Decision systems",
    body: "I build analytics and modeling systems that reduce ambiguity: scenarios, clear assumptions, and measurable outcomes.",
  },
  {
    title: "Shipping discipline",
    body: "Versioned artifacts, reproducible evaluations, and monitoring aligned with real business risk.",
  },
  {
    title: "Communication",
    body: "I write to make trade-offs legible to Finance, Product, and Engineering—so teams can move forward.",
  },
];

const EXPERIENCE = [
  {
    role: "Senior Data Analyst / Decision Systems",
    org: "Sample Tech Company",
    dates: "2023 — Present",
    bullets: [
      "Built forecasting models that finance teams used for quarterly planning scenarios.",
      "Designed model evaluation and monitoring workflows to maintain quality at scale.",
      "Partnered with Product and Engineering to turn metrics into clear, actionable decisions.",
    ],
  },
  {
    role: "Data Analyst",
    org: "Previous Company",
    dates: "2020 — 2023",
    bullets: [
      "Developed risk and ranking models with human-in-the-loop workflows.",
      "Improved pipeline reliability and reduced analyst workload through better triage systems.",
    ],
  },
];

const SKILLS = [
  "Forecasting & cohort analysis",
  "Causal reasoning (when appropriate)",
  "Experimentation & evaluation harnesses",
  "Python, SQL, R",
  "Production analytics & monitoring",
  "Clear writing & stakeholder alignment",
];

export default function Resume() {
  return (
    <main className="min-h-screen bg-background">
      <header className="border-b">
        <div className="container py-12 md:py-16">
          <div className="max-w-3xl">
            <Badge variant="secondary">Resume</Badge>
            <h1 className="mt-5 text-balance text-4xl font-semibold tracking-tight md:text-5xl">
              A work history you can skim.
            </h1>
            <p className="mt-4 text-pretty text-lg text-muted-foreground">
              I like work that reads like a memo: assumptions up front, decisions explained, impact measured.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild>
                <a href="mailto:contact@example.com">Email</a>
              </Button>
              <Button asChild variant="outline">
                <a href="#" onClick={(e) => e.preventDefault()}>
                  Download PDF (placeholder)
                </a>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <section className="container py-10 md:py-12">
        <div className="grid gap-8 lg:grid-cols-[1fr,320px]">
          <div className="min-w-0 space-y-8">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl tracking-tight">Highlights</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {HIGHLIGHTS.map((h, idx) => (
                  <div key={h.title} className="space-y-2">
                    <div className="text-sm font-medium">{h.title}</div>
                    <p className="text-sm text-muted-foreground">{h.body}</p>
                    {idx < HIGHLIGHTS.length - 1 ? <Separator /> : null}
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-xl tracking-tight">Experience</CardTitle>
              </CardHeader>
              <CardContent className="space-y-8">
                {EXPERIENCE.map((e, idx) => (
                  <div key={`${e.org}-${e.role}`} className="space-y-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <div className="text-sm font-medium">{e.role}</div>
                        <div className="text-sm text-muted-foreground">{e.org}</div>
                      </div>
                      <div className="text-xs text-muted-foreground">{e.dates}</div>
                    </div>
                    <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
                      {e.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                    {idx < EXPERIENCE.length - 1 ? <Separator /> : null}
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          <aside className="min-w-0">
            <div className="sticky top-8 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm font-medium">Skills</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {SKILLS.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-sm font-medium">Links</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <a className="block text-muted-foreground hover:text-foreground" href="#" onClick={(e) => e.preventDefault()}>
                    LinkedIn (placeholder)
                  </a>
                  <a className="block text-muted-foreground hover:text-foreground" href="#" onClick={(e) => e.preventDefault()}>
                    GitHub (placeholder)
                  </a>
                </CardContent>
              </Card>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
