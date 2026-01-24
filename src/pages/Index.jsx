import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getFeaturedCaseStudies } from "@/content/caseStudies";

const Index = () => {
  const featured = getFeaturedCaseStudies();

  return (
    <main className="min-h-screen bg-background">
      <header className="container py-14 md:py-20">
        <div className="max-w-3xl">
          <Badge variant="secondary">Data Narrative Studio • Case Studies</Badge>
          <h1 className="mt-5 text-balance text-4xl font-semibold tracking-tight md:text-6xl">
            We turn operational data into clear, decision-ready stories.
          </h1>
          <p className="mt-5 max-w-2xl text-pretty text-lg text-muted-foreground md:text-xl">
            Each piece shows the business goal, the modeling path, and what shipped—so teams can see how data work lands in the real world.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild>
              <Link to="/work">View selected work</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/work/urban-mobility-dash">Read a case study</Link>
            </Button>
          </div>
        </div>
      </header>

      <section className="container pb-16 md:pb-24">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Selected work</h2>
            <p className="mt-1 text-sm text-muted-foreground">Three deep dives—no link farms.</p>
          </div>
          <Button asChild variant="ghost">
            <Link to="/work">All case studies</Link>
          </Button>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {featured.map((cs) => (
            <Card key={cs.slug} className="group overflow-hidden">
              <CardHeader>
                <CardTitle className="text-xl tracking-tight">{cs.title}</CardTitle>
                <div className="mt-2 flex flex-wrap gap-2">
                  {cs.tags.slice(0, 3).map((t) => (
                    <Badge key={t} variant="secondary">
                      {t}
                    </Badge>
                  ))}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">{cs.subtitle}</p>
                <div className="flex items-center justify-between">
                  <div className="text-sm">
                    <span className="text-muted-foreground">Impact:</span> {cs.hook.roiHeadline}
                  </div>
                  <Button asChild variant="secondary" className="transition-transform group-hover:-translate-y-0.5">
                    <Link to={`/work/${cs.slug}`}>Deep dive</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Index;
