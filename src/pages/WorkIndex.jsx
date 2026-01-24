import { Link } from "react-router-dom";
import { CASE_STUDIES } from "@/content/caseStudies";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function WorkIndex() {
  return (
    <main className="min-h-screen bg-background">
      <header className="container py-12 md:py-16">
        <div className="max-w-3xl">
          <Badge variant="secondary">Selected Work</Badge>
          <h1 className="mt-5 text-balance text-4xl font-semibold tracking-tight md:text-5xl">
            Case studies built for leaders and delivery teams alike.
          </h1>
          <p className="mt-4 max-w-2xl text-pretty text-lg text-muted-foreground">
            Each piece pairs business stakes with the modeling approach and what shipped, so you can see the full path from idea to outcome.
          </p>

          <div className="mt-7">
            <Button asChild variant="outline">
              <Link to="/">Back to home</Link>
            </Button>
          </div>
        </div>
      </header>

      <section className="container pb-16 md:pb-24">
        <div className="grid gap-6 lg:grid-cols-2">
          {CASE_STUDIES.map((cs) => (
            <Card key={cs.slug} className="group">
              <CardHeader>
                <div className="flex flex-wrap items-center gap-2">
                  {cs.tags.slice(0, 3).map((t) => (
                    <Badge key={t} variant="secondary">
                      {t}
                    </Badge>
                  ))}
                  <span className="text-xs text-muted-foreground">{cs.date}</span>
                </div>
                <CardTitle className="mt-2 text-2xl tracking-tight">{cs.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">{cs.subtitle}</p>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="text-sm">
                    <span className="text-muted-foreground">Impact:</span> {cs.hook.roiHeadline}
                  </div>
                  <Button asChild className="transition-transform group-hover:-translate-y-0.5">
                    <Link to={`/work/${cs.slug}`}>Read</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}
