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
      <header className="border-b">
        <div className="container py-12 md:py-16">
          <div className="max-w-3xl">
            <Badge variant="secondary">About / Philosophy</Badge>
            <h1 className="mt-5 text-balance text-4xl font-semibold tracking-tight md:text-5xl">Writing, rigor, and leverage.</h1>
            <p className="mt-4 text-pretty text-lg text-muted-foreground">
              I care about work that holds up in a room: clear assumptions, measurable outcomes, and engineering decisions you can defend.
            </p>
          </div>
        </div>
      </header>

      <section className="container py-10 md:py-12">
        <div className="max-w-3xl">
          <Card>
            <CardHeader className="space-y-1">
              <CardTitle className="text-xl tracking-tight">Current experiments</CardTitle>
              <p className="text-sm text-muted-foreground">A small list of ideas I’m actively stress-testing.</p>
            </CardHeader>
            <CardContent className="space-y-6">
              {EXPERIMENTS.map((e, idx) => (
                <div key={e.title} className="space-y-2">
                  <div className="text-sm font-medium">{e.title}</div>
                  <p className="text-sm text-muted-foreground">{e.note}</p>
                  {idx < EXPERIMENTS.length - 1 ? <Separator /> : null}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
}
