import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import ScrollReveal from "@/components/motion/ScrollReveal";
import SpotlightCard from "@/components/motion/SpotlightCard";
import { motion } from "framer-motion";
import { Lightbulb, FileCode2, FlaskConical } from "lucide-react";

const EXPERIMENTS = [
  {
    title: "Scenario-first metrics",
    note: "Treat KPI movement as a set of controllable levers, not a single forecast.",
    icon: Lightbulb,
  },
  {
    title: "Decision memos as code",
    note: "Ship model/analytics changes with a short, diffable rationale and a rollback path.",
    icon: FileCode2,
  },
  {
    title: "Evaluation harnesses",
    note: "Make experiments cheap by standardizing datasets, metrics, and failure modes.",
    icon: FlaskConical,
  },
];

const PRINCIPLES = [
  { label: "Clarity over cleverness", desc: "Explain trade-offs so anyone in the room can push back." },
  { label: "Ship with a rollback", desc: "Every deployment has a revert path documented before merge." },
  { label: "Metrics are hypotheses", desc: "Treat KPIs as falsifiable claims, not vanity numbers." },
  { label: "Write it down", desc: "If a decision isn't written, it isn't a decision." },
];

export default function About() {
  return (
    <main className="min-h-screen bg-background">
      <header className="relative overflow-hidden border-b border-border/40 bg-secondary/20">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/[0.03] via-transparent to-primary/[0.02]" />
        <div className="container relative py-24 md:py-32">
          <div className="max-w-4xl space-y-8">
            <ScrollReveal>
              <Badge variant="secondary" className="rounded-full bg-background px-4 py-1.5 text-sm font-medium uppercase tracking-wider text-foreground">About / Philosophy</Badge>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h1 className="text-balance font-serif text-5xl font-extrabold tracking-tighter text-primary md:text-7xl">Writing, rigor, and leverage.</h1>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <p className="max-w-2xl text-pretty text-xl leading-relaxed text-muted-foreground">
                I care about work that holds up in a room: clear assumptions, measurable outcomes, and engineering decisions you can defend.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </header>

      {/* Operating Principles */}
      <section className="container py-16 md:py-24">
        <ScrollReveal>
          <h2 className="mb-12 font-serif text-3xl font-bold tracking-tight text-primary md:text-4xl">Operating principles</h2>
        </ScrollReveal>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PRINCIPLES.map((p, idx) => (
            <ScrollReveal key={p.label} delay={idx * 0.08}>
              <SpotlightCard className="h-full rounded-2xl" spotlightColor="rgba(120,119,198,0.06)">
                <div className="h-full rounded-2xl border border-border/30 bg-secondary/20 p-6 transition-colors hover:bg-secondary/40">
                  <motion.div
                    className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 font-serif text-sm font-bold text-primary"
                    whileHover={{ rotate: 8 }}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </motion.div>
                  <h3 className="mb-2 text-lg font-bold text-primary">{p.label}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                </div>
              </SpotlightCard>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Current Experiments */}
      <section className="container pb-16 md:pb-24">
        <div className="max-w-4xl">
          <ScrollReveal>
            <Card className="rounded-3xl border-none bg-secondary/30 shadow-sm overflow-hidden">
              <CardHeader className="space-y-2 p-8 pb-4">
                <CardTitle className="font-serif text-2xl font-bold tracking-tight">Current experiments</CardTitle>
                <p className="text-base text-muted-foreground">A small list of ideas I'm actively stress-testing.</p>
              </CardHeader>
              <CardContent className="space-y-8 p-8 pt-4">
                {EXPERIMENTS.map((e, idx) => (
                  <ScrollReveal key={e.title} delay={idx * 0.1}>
                    <div className="group flex gap-4">
                      <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/5 text-primary transition-colors group-hover:bg-primary/10">
                        <e.icon className="h-5 w-5" />
                      </div>
                      <div className="space-y-2">
                        <div className="text-lg font-bold text-primary">{e.title}</div>
                        <p className="text-base leading-relaxed text-muted-foreground">{e.note}</p>
                      </div>
                    </div>
                    {idx < EXPERIMENTS.length - 1 ? <Separator className="mt-6 bg-border/50" /> : null}
                  </ScrollReveal>
                ))}
              </CardContent>
            </Card>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
