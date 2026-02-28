import { Link } from "react-router-dom";
import { CASE_STUDIES } from "@/content/caseStudies";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowUpRight } from "lucide-react";
import ScrollReveal from "@/components/motion/ScrollReveal";
import TiltCard from "@/components/motion/TiltCard";
import SpotlightCard from "@/components/motion/SpotlightCard";

export default function WorkIndex() {
  return (
    <main className="min-h-screen bg-background py-32">
      <header className="container mb-20 flex max-w-5xl flex-col gap-6 text-center md:mb-32 md:text-left">
        <ScrollReveal>
          <Badge variant="secondary" className="w-fit self-center rounded-full px-4 py-1.5 text-sm font-medium uppercase tracking-wider md:self-start">
            Portfolio
          </Badge>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <h1 className="text-balance font-serif text-5xl font-extrabold tracking-tighter text-primary md:text-7xl lg:text-8xl">
            Case Studies & Projects
          </h1>
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <p className="mx-auto max-w-3xl text-lg leading-relaxed text-muted-foreground md:mx-0 md:text-2xl">
            Deep dives into data science problems, focusing on business ROI, technical strategy, and engineering trade-offs.
          </p>
        </ScrollReveal>
      </header>

      <section className="container max-w-6xl px-4 md:px-6">
        <div className="grid gap-10 md:grid-cols-2">
          {CASE_STUDIES.map((cs, idx) => (
            <ScrollReveal key={cs.slug} delay={idx * 0.08} direction={idx % 2 === 0 ? "left" : "right"}>
              <TiltCard maxRotation={4}>
                <Link to={`/work/${cs.slug}`} className="group block h-full">
                  <SpotlightCard spotlightColor="rgba(120,119,198,0.06)" className="rounded-3xl">
                    <Card className="h-full overflow-hidden rounded-3xl border-none bg-secondary/30 transition-all duration-300 hover:bg-secondary/60 hover:shadow-2xl hover:shadow-secondary/20">
                      <CardHeader className="space-y-6 p-8 pb-4">
                        <div className="flex flex-wrap items-center justify-between gap-4">
                          <div className="flex flex-wrap gap-2">
                            {cs.tags.map((t) => (
                              <Badge key={t} variant="secondary" className="rounded-full bg-background/80 px-3 py-1 text-xs font-medium uppercase tracking-wide backdrop-blur-sm">
                                {t}
                              </Badge>
                            ))}
                          </div>
                          <span className="text-xs font-medium text-muted-foreground/60 tabular-nums">{cs.date}</span>
                        </div>
                        <CardTitle className="flex items-start justify-between gap-4 font-serif text-3xl font-bold leading-tight tracking-tight text-primary group-hover:text-primary">
                          {cs.title}
                          <ArrowUpRight className="h-6 w-6 text-muted-foreground/50 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-primary" />
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-8 p-8 pt-2">
                        <p className="text-base leading-relaxed text-muted-foreground/80 line-clamp-3">
                          {cs.subtitle}
                        </p>

                        {/* Detailed Metrics */}
                        <div className="rounded-2xl bg-background/50 p-6 backdrop-blur-sm transition-colors group-hover:bg-background/80">
                          <div className="grid grid-cols-2 gap-8">
                            {cs.hook.metrics.slice(0, 2).map((m) => (
                              <div key={m.label} className="space-y-1">
                                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground/60">{m.label}</p>
                                <p className="text-xl font-bold text-primary">{m.value}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </SpotlightCard>
                </Link>
              </TiltCard>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </main>
  );
}
