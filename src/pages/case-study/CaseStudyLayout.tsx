import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import type { CaseStudy } from "@/content/caseStudies";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import CaseStudyTOC, { type TocItem } from "@/components/case-study/CaseStudyTOC";
import CaseStudySection from "@/components/case-study/CaseStudySection";
import VisualizationRail from "@/components/case-study/VisualizationRail";
import { ArrowLeft, Calendar, Tag } from "lucide-react";

function useActiveSection(sectionIds: string[]) {
  const [activeId, setActiveId] = useState<string | null>(sectionIds[0] ?? null);

  useEffect(() => {
    const els = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (els.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // pick the most visible intersecting section
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0));
        const top = visible[0];
        if (top?.target?.id) setActiveId(top.target.id);
      },
      {
        root: null,
        threshold: [0.2, 0.4, 0.6],
        rootMargin: "-10% 0px -70% 0px",
      }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sectionIds.join("|")]);

  return activeId;
}

export default function CaseStudyLayout({ caseStudy }: { caseStudy: CaseStudy }) {
  const toc: TocItem[] = useMemo(
    () =>
      caseStudy.sections.map((s) => ({
        id: s.id,
        label: s.title,
        eyebrow: s.eyebrow,
      })),
    [caseStudy.sections]
  );

  const activeId = useActiveSection(toc.map((t) => t.id));

  return (
    <main className="min-h-screen bg-background">
      {/* Editorial Header */}
      <header className="border-b bg-muted/20 pb-16 pt-24">
        <div className="container max-w-5xl">
          <Button asChild variant="ghost" className="mb-8 pl-0 text-muted-foreground hover:text-foreground">
            <Link to="/work">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Portfolio
            </Link>
          </Button>

          <div className="space-y-6">
            <div className="flex flex-wrap gap-3">
              <Badge variant="secondary" className="uppercase tracking-widest text-xs font-semibold">
                Case Study
              </Badge>
              {caseStudy.tags.map((t) => (
                <Badge key={t} variant="outline" className="uppercase tracking-widest text-xs">
                  {t}
                </Badge>
              ))}
            </div>

            <h1 className="text-balance font-serif text-4xl font-bold tracking-tight text-primary md:text-6xl lg:text-7xl">
              {caseStudy.title}
            </h1>

            <p className="max-w-3xl text-pretty text-xl text-muted-foreground md:text-2xl/relaxed">
              {caseStudy.subtitle}
            </p>

            <div className="flex items-center gap-6 pt-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <time dateTime={caseStudy.date}>{caseStudy.date}</time>
              </div>
              <div className="h-1 w-1 rounded-full bg-border" />
              <div className="flex items-center gap-2">
                 <span>Data Science Engineering</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[240px,1fr,300px] xl:gap-16">
          {/* Left: sticky TOC */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-8">
              <div className="space-y-2">
                <h3 className="font-serif text-sm font-semibold tracking-wide uppercase text-muted-foreground">
                  Contents
                </h3>
                <CaseStudyTOC items={toc} activeId={activeId} />
              </div>
            </div>
          </aside>

          {/* Center: Content */}
          <article className="min-w-0 space-y-12">
            {/* Executive Summary Section */}
            <section className="space-y-8">
               <div className="grid gap-6 md:grid-cols-2">
                 {/* Impact Card */}
                 <Card className="border-l-4 border-l-primary shadow-sm">
                   <CardHeader className="pb-2">
                     <CardTitle className="text-sm uppercase tracking-wide text-muted-foreground">
                       Business Impact
                     </CardTitle>
                   </CardHeader>
                   <CardContent className="space-y-4">
                     <div className="text-2xl font-bold text-primary">
                       {caseStudy.hook.roiHeadline}
                     </div>
                     <div className="grid gap-4 border-t pt-4">
                       {caseStudy.hook.metrics.map((m) => (
                         <div key={m.label} className="flex justify-between text-sm">
                           <span className="text-muted-foreground">{m.label}</span>
                           <span className="font-mono font-medium">{m.value}</span>
                         </div>
                       ))}
                     </div>
                   </CardContent>
                 </Card>

                 {/* Tech Strategy Card */}
                 <Card className="shadow-sm">
                   <CardHeader className="pb-2">
                     <CardTitle className="text-sm uppercase tracking-wide text-muted-foreground">
                       Technical Strategy
                     </CardTitle>
                   </CardHeader>
                   <CardContent className="space-y-4">
                     <p className="text-sm leading-relaxed text-foreground/90">
                       {caseStudy.technicalStrategy.summary}
                     </p>
                     <div className="space-y-2 border-t pt-4">
                       {caseStudy.technicalStrategy.decisions.map((d) => (
                         <div key={d.label} className="grid grid-cols-[100px,1fr] gap-2 text-sm">
                           <span className="font-medium text-muted-foreground">{d.label}:</span>
                           <span>{d.value}</span>
                         </div>
                       ))}
                     </div>
                   </CardContent>
                 </Card>
               </div>
            </section>

            <Separator />

            {/* Main Sections */}
            <div className="space-y-16">
              {caseStudy.sections.map((section) => (
                <CaseStudySection key={section.id} section={section} />
              ))}
            </div>

            <Separator />

            {/* Footer Navigation */}
            <div className="flex justify-between pt-8">
               <Button asChild variant="outline">
                 <Link to="/work">
                   <ArrowLeft className="mr-2 h-4 w-4" />
                   Back to Portfolio
                 </Link>
               </Button>
            </div>
          </article>

          {/* Right: visualization rail */}
          <aside className="hidden xl:block">
            <div className="sticky top-24 space-y-8">
               <h3 className="font-serif text-sm font-semibold tracking-wide uppercase text-muted-foreground">
                  Visuals
               </h3>
               <VisualizationRail caseStudy={caseStudy} />
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
