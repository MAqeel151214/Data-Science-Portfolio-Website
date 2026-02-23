import { Link } from "react-router-dom";
import { CASE_STUDIES } from "@/content/caseStudies";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowUpRight } from "lucide-react";

export default function WorkIndex() {
  return (
    <main className="min-h-screen bg-background py-16">
      <header className="container mb-12 flex max-w-5xl flex-col gap-4 text-center md:mb-20 md:text-left">
        <Badge variant="secondary" className="w-fit self-center md:self-start uppercase tracking-widest text-xs">
          Portfolio
        </Badge>
        <h1 className="font-serif text-4xl font-bold tracking-tight text-primary md:text-6xl">
          Case Studies & Projects
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground md:mx-0 md:text-xl">
          Deep dives into data science problems, focusing on business ROI, technical strategy, and engineering trade-offs.
        </p>
      </header>

      <section className="container max-w-5xl">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2">
          {CASE_STUDIES.map((cs) => (
            <Link key={cs.slug} to={`/work/${cs.slug}`} className="group block h-full">
              <Card className="h-full overflow-hidden border bg-card transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                <CardHeader className="space-y-4 pb-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-2">
                      {cs.tags.map((t) => (
                        <Badge key={t} variant="outline" className="font-normal text-xs uppercase tracking-wide">
                          {t}
                        </Badge>
                      ))}
                    </div>
                    <span className="text-xs text-muted-foreground tabular-nums">{cs.date}</span>
                  </div>
                  <CardTitle className="font-serif text-2xl leading-tight group-hover:text-primary/90 flex items-start justify-between gap-4">
                    {cs.title}
                    <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <p className="text-muted-foreground line-clamp-3">
                    {cs.subtitle}
                  </p>

                  {/* Detailed Metrics */}
                  <div className="rounded-lg bg-muted/30 p-4">
                    <div className="grid grid-cols-2 gap-4">
                      {cs.hook.metrics.slice(0, 2).map((m) => (
                        <div key={m.label}>
                          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{m.label}</p>
                          <p className="font-semibold text-primary">{m.value}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
