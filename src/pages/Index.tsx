import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getFeaturedCaseStudies } from "@/content/caseStudies";
import { ArrowRight, TrendingUp } from "lucide-react";

const Index = () => {
  const featured = getFeaturedCaseStudies();

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="container flex min-h-[80vh] flex-col items-center justify-center py-24 text-center">
        <div className="max-w-4xl space-y-8">
          <Badge variant="outline" className="px-4 py-1 text-sm uppercase tracking-widest">
            Data Narrative Studio
          </Badge>

          <h1 className="text-balance font-serif text-5xl font-bold tracking-tight text-primary sm:text-6xl md:text-7xl lg:text-8xl">
            Building decision systems for measurable impact.
          </h1>

          <p className="mx-auto max-w-2xl text-pretty text-lg text-muted-foreground md:text-xl/relaxed">
            I turn messy data into clear strategic advantages. Editorial deep dives into ROI, modeling strategy, and engineering rigor.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button asChild size="lg" className="h-12 px-8 text-base">
              <Link to="/work">
                View Selected Work <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="h-12 px-8 text-base">
              <Link to="/about">About Me</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Selected Work Section */}
      <section className="container pb-24 md:pb-32">
        <div className="mb-12 flex items-end justify-between border-b pb-4">
          <div>
            <h2 className="font-serif text-3xl font-semibold tracking-tight md:text-4xl">
              Selected Work
            </h2>
            <p className="mt-2 text-muted-foreground">
              Recent case studies and technical deep dives.
            </p>
          </div>
          <Button asChild variant="ghost" className="hidden sm:flex">
            <Link to="/work">View all case studies &rarr;</Link>
          </Button>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((cs) => (
            <Link key={cs.slug} to={`/work/${cs.slug}`} className="group block h-full">
              <Card className="h-full overflow-hidden border transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                <CardHeader className="space-y-4 pb-4">
                  <div className="flex flex-wrap gap-2">
                    {cs.tags.slice(0, 2).map((t) => (
                      <Badge key={t} variant="secondary" className="font-normal text-xs uppercase tracking-wide">
                        {t}
                      </Badge>
                    ))}
                  </div>
                  <CardTitle className="font-serif text-2xl leading-tight group-hover:text-primary/90">
                    {cs.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <p className="text-muted-foreground line-clamp-3">
                    {cs.subtitle}
                  </p>

                  {/* Key Metrics Preview */}
                  <div className="grid grid-cols-2 gap-4 rounded-lg bg-muted/30 p-4">
                    <div className="space-y-1">
                      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Impact</p>
                      <div className="flex items-center gap-1.5 font-semibold text-primary">
                        <TrendingUp className="h-3.5 w-3.5" />
                        {cs.hook.roiHeadline}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        <div className="mt-8 flex justify-center sm:hidden">
          <Button asChild variant="outline" className="w-full">
            <Link to="/work">View all case studies</Link>
          </Button>
        </div>
      </section>
    </main>
  );
};

export default Index;
