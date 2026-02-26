import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getFeaturedCaseStudies } from "@/content/caseStudies";
import { ArrowRight, TrendingUp } from "lucide-react";

const Index = () => {
  const featured = getFeaturedCaseStudies();

  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section className="container flex min-h-[85vh] flex-col items-center justify-center py-32 text-center md:py-48">
        <div className="max-w-5xl space-y-10">
          <Badge variant="secondary" className="rounded-full px-4 py-1.5 text-sm font-medium uppercase tracking-wider">
            Data Narrative Studio
          </Badge>

          <h1 className="text-balance font-serif text-6xl font-extrabold leading-[0.9] tracking-tighter text-primary sm:text-7xl md:text-8xl lg:text-9xl">
            Building decision systems for measurable impact.
          </h1>

          <p className="mx-auto max-w-2xl text-pretty text-lg text-muted-foreground md:text-xl/relaxed lg:text-2xl/relaxed">
            I turn messy data into clear strategic advantages. Editorial deep dives into ROI, modeling strategy, and engineering rigor.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button asChild size="lg" className="h-14 rounded-full px-10 text-lg font-semibold shadow-lg shadow-primary/20 transition-all hover:scale-105 hover:shadow-primary/30">
              <Link to="/work">
                View Selected Work <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="h-14 rounded-full border-2 px-10 text-lg font-medium hover:bg-secondary">
              <Link to="/about">About Me</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Selected Work Section */}
      <section className="container pb-32">
        <div className="mb-16 flex items-end justify-between">
          <div>
            <h2 className="font-serif text-4xl font-bold tracking-tighter md:text-5xl">
              Selected Work
            </h2>
            <p className="mt-4 text-xl text-muted-foreground">
              Recent case studies and technical deep dives.
            </p>
          </div>
          <Button asChild variant="ghost" className="hidden rounded-full sm:flex">
            <Link to="/work">View all case studies &rarr;</Link>
          </Button>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((cs) => (
            <Link key={cs.slug} to={`/work/${cs.slug}`} className="group block h-full">
              <Card className="h-full overflow-hidden rounded-2xl border-none bg-secondary/30 transition-all duration-300 hover:-translate-y-1 hover:bg-secondary/60 hover:shadow-xl hover:shadow-secondary/20">
                <CardHeader className="space-y-4 p-8 pb-4">
                  <div className="flex flex-wrap gap-2">
                    {cs.tags.slice(0, 2).map((t) => (
                      <Badge key={t} variant="background" className="rounded-full bg-background/80 px-3 py-1 text-xs font-medium uppercase tracking-wide text-muted-foreground backdrop-blur-sm">
                        {t}
                      </Badge>
                    ))}
                  </div>
                  <CardTitle className="font-serif text-3xl font-bold leading-tight tracking-tight text-primary group-hover:text-primary">
                    {cs.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6 p-8 pt-2">
                  <p className="text-base leading-relaxed text-muted-foreground/80 line-clamp-3">
                    {cs.subtitle}
                  </p>

                  {/* Key Metrics Preview */}
                  <div className="grid grid-cols-1 gap-4 rounded-xl bg-background/50 p-4 backdrop-blur-sm">
                    <div className="space-y-1">
                      <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Impact</p>
                      <div className="flex items-center gap-2 text-lg font-bold text-primary">
                        <TrendingUp className="h-5 w-5 text-green-600" />
                        {cs.hook.roiHeadline}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        <div className="mt-12 flex justify-center sm:hidden">
          <Button asChild variant="outline" className="w-full rounded-full">
            <Link to="/work">View all case studies</Link>
          </Button>
        </div>
      </section>
    </main>
  );
};

export default Index;
