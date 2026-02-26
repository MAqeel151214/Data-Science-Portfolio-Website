import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const HIGHLIGHTS = [
  {
    title: "Decision systems",
    body: "I build analytics + modeling systems that reduce ambiguity: scenarios, assumptions, and measurable outcomes.",
  },
  {
    title: "Shipping discipline",
    body: "Versioned artifacts, reproducible evals, and monitoring that matches real business risk.",
  },
  {
    title: "Communication",
    body: "I write to make trade-offs legible to Finance, Product, and Engineering—so teams can move.",
  },
];

const EXPERIENCE = [
  {
    role: "Senior Data Scientist / Decision Systems",
    org: "Your Company",
    dates: "2023 — Present",
    bullets: [
      "Built retention + revenue forecasting that finance used for planning scenarios.",
      "Designed model evaluation and monitoring workflows to keep iteration safe.",
      "Partnered with Product/Eng to turn metrics into decisions (not dashboards).",
    ],
  },
  {
    role: "Data Scientist",
    org: "Previous Company",
    dates: "2020 — 2023",
    bullets: [
      "Developed risk / ranking models with human-in-the-loop workflows.",
      "Improved pipeline reliability and reduced analyst load through better triage.",
    ],
  },
];

const SKILLS = [
  "Forecasting & cohorts",
  "Causal reasoning (when appropriate)",
  "Experimentation & evaluation harnesses",
  "Python, SQL",
  "Production analytics + monitoring",
  "Clear writing & stakeholder alignment",
];

export default function Resume() {
  return (
    <main className="min-h-screen bg-background">
      <header className="border-b border-border/40 bg-secondary/20">
        <div className="container py-24 md:py-32">
          <div className="max-w-4xl space-y-8">
            <Badge variant="secondary" className="rounded-full bg-background px-4 py-1.5 text-sm font-medium uppercase tracking-wider text-foreground">Resume</Badge>
            <h1 className="text-balance font-serif text-5xl font-extrabold tracking-tighter text-primary md:text-7xl">A work history you can skim.</h1>
            <p className="max-w-2xl text-pretty text-xl leading-relaxed text-muted-foreground">
              I like work that reads as a memo: assumptions up front, decisions explained, impact measured.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Button asChild className="rounded-full px-8">
                <a href="mailto:hello@example.com">Email</a>
              </Button>
              <Button asChild variant="outline" className="rounded-full border-2 px-8">
                <a href="#" onClick={(e) => e.preventDefault()}>
                  Download PDF (placeholder)
                </a>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <section className="container py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr,360px]">
          <div className="min-w-0 space-y-12">
            <Card className="rounded-3xl border-none bg-secondary/30 shadow-sm">
              <CardHeader className="p-8 pb-4">
                <CardTitle className="font-serif text-2xl font-bold tracking-tight">Highlights</CardTitle>
              </CardHeader>
              <CardContent className="space-y-8 p-8 pt-4">
                {HIGHLIGHTS.map((h, idx) => (
                  <div key={h.title} className="space-y-3">
                    <div className="text-lg font-bold text-primary">{h.title}</div>
                    <p className="text-base leading-relaxed text-muted-foreground">{h.body}</p>
                    {idx < HIGHLIGHTS.length - 1 ? <Separator className="bg-border/50" /> : null}
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="rounded-3xl border-none bg-secondary/30 shadow-sm">
              <CardHeader className="p-8 pb-4">
                <CardTitle className="font-serif text-2xl font-bold tracking-tight">Experience</CardTitle>
              </CardHeader>
              <CardContent className="space-y-10 p-8 pt-4">
                {EXPERIENCE.map((e, idx) => (
                  <div key={`${e.org}-${e.role}`} className="space-y-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <div className="text-lg font-bold text-primary">{e.role}</div>
                        <div className="text-base font-medium text-muted-foreground">{e.org}</div>
                      </div>
                      <div className="text-sm font-medium text-muted-foreground/60 tabular-nums">{e.dates}</div>
                    </div>
                    <ul className="list-disc space-y-3 pl-5 text-base text-muted-foreground/90">
                      {e.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                    {idx < EXPERIENCE.length - 1 ? <Separator className="mt-8 bg-border/50" /> : null}
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          <aside className="min-w-0">
            <div className="sticky top-24 space-y-8">
              <Card className="rounded-3xl border-none bg-background shadow-lg shadow-secondary/20">
                <CardHeader className="p-8 pb-4">
                  <CardTitle className="font-serif text-lg font-bold">Skills</CardTitle>
                </CardHeader>
                <CardContent className="p-8 pt-4">
                  <ul className="space-y-3 text-base font-medium text-muted-foreground">
                    {SKILLS.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="rounded-3xl border-none bg-background shadow-lg shadow-secondary/20">
                <CardHeader className="p-8 pb-4">
                  <CardTitle className="font-serif text-lg font-bold">Links</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 p-8 pt-4 text-base font-medium">
                  <a className="block text-muted-foreground hover:text-primary transition-colors" href="#" onClick={(e) => e.preventDefault()}>
                    LinkedIn
                  </a>
                  <a className="block text-muted-foreground hover:text-primary transition-colors" href="#" onClick={(e) => e.preventDefault()}>
                    GitHub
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
