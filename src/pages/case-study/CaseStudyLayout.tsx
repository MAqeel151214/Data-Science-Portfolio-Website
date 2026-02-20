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
      <header className="border-b">
        <div className="container py-10 md:py-12">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="secondary">Case Study</Badge>
                <span className="text-xs text-muted-foreground">{caseStudy.date}</span>
              </div>
              <h1 className="mt-4 text-balance text-3xl font-semibold tracking-tight md:text-5xl">{caseStudy.title}</h1>
              <p className="mt-3 max-w-3xl text-pretty text-lg text-muted-foreground">{caseStudy.subtitle}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {caseStudy.tags.map((t) => (
                  <Badge key={t} variant="outline">
                    {t}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button asChild variant="outline">
                <Link to="/work">All work</Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container py-10 md:py-12">
        <div className="grid gap-8 lg:grid-cols-[240px,1fr,360px]">
          {/* Left: sticky TOC */}
          <aside className="hidden lg:block">
            <div className="sticky top-8">
              <CaseStudyTOC items={toc} activeId={activeId} />
            </div>
          </aside>

          {/* Center: editorial narrative */}
          <article className="min-w-0">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl tracking-tight">Business impact</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">{caseStudy.hook.roiHeadline}</p>
                <div className="grid gap-3 sm:grid-cols-3">
                  {caseStudy.hook.metrics.map((m) => (
                    <div key={m.label} className="rounded-md border p-3">
                      <div className="text-xs text-muted-foreground">{m.label}</div>
                      <div className="mt-1 text-lg font-semibold tracking-tight">{m.value}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Separator className="my-8" />

            <Card>
              <CardHeader>
                <CardTitle className="text-xl tracking-tight">Technical strategy</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">{caseStudy.technicalStrategy.summary}</p>
                <div className="grid gap-3 sm:grid-cols-3">
                  {caseStudy.technicalStrategy.decisions.map((d) => (
                    <div key={d.label} className="rounded-md border p-3">
                      <div className="text-xs text-muted-foreground">{d.label}</div>
                      <div className="mt-1 text-sm font-medium">{d.value}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Separator className="my-8" />

            <div className="space-y-10">
              {caseStudy.sections.map((section) => (
                <CaseStudySection key={section.id} section={section} />
              ))}
            </div>
          </article>

          {/* Right: visualization rail */}
          <aside className="min-w-0">
            <div className="sticky top-8">
              <VisualizationRail caseStudy={caseStudy} />
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
