import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const EXPERIMENTS = [
  {
    title: "Scenario-first metrics",
    note: "Treat KPI movement as a set of controllable levers, not a single forecast.",
  },
  {
    title: "Decision memos as code",
    note: "Ship model/analytics changes with a short, diffable rationale and a rollback path.",
  },
  {
    title: "Evaluation harnesses",
    note: "Make experiments cheap by standardizing datasets, metrics, and failure modes.",
  },
];

export default function About() {
  return (
    <main className="min-h-screen bg-background">
      <header className="border-b border-border/40 bg-secondary/20">
        <div className="container py-24 md:py-32">
          <div className="max-w-4xl space-y-8">
            <Badge variant="secondary" className="rounded-full bg-background px-4 py-1.5 text-sm font-medium uppercase tracking-wider text-foreground">About / Philosophy</Badge>
            <h1 className="text-balance font-serif text-5xl font-extrabold tracking-tighter text-primary md:text-7xl">Writing, rigor, and leverage.</h1>
            <p className="max-w-2xl text-pretty text-xl leading-relaxed text-muted-foreground">
              I care about work that holds up in a room: clear assumptions, measurable outcomes, and engineering decisions you can defend.
            </p>
          </div>
        </div>
      </header>

      <section className="container py-16 md:py-24">
        <div className="max-w-4xl">
          <Card className="rounded-3xl border-none bg-secondary/30 shadow-sm">
            <CardHeader className="space-y-2 p-8 pb-4">
              <CardTitle className="font-serif text-2xl font-bold tracking-tight">Current experiments</CardTitle>
              <p className="text-base text-muted-foreground">A small list of ideas I’m actively stress-testing.</p>
            </CardHeader>
            <CardContent className="space-y-8 p-8 pt-4">
              {EXPERIMENTS.map((e, idx) => (
                <div key={e.title} className="space-y-3">
                  <div className="text-lg font-bold text-primary">{e.title}</div>
                  <p className="text-base leading-relaxed text-muted-foreground">{e.note}</p>
                  {idx < EXPERIMENTS.length - 1 ? <Separator className="bg-border/50" /> : null}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
}
