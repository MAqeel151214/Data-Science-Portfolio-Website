import type { CaseStudySection as CaseStudySectionType } from "@/content/caseStudies";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import CodeSnippet from "@/components/case-study/CodeSnippet";

export default function CaseStudySection({ section }: { section: CaseStudySectionType }) {
  return (
    <section id={section.id} className="scroll-mt-24">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          {section.eyebrow ? <Badge variant="secondary">{section.eyebrow}</Badge> : null}
          <h2 className="text-2xl font-semibold tracking-tight">{section.title}</h2>
        </div>
        <Separator />
        <div className="space-y-4">
          {section.body.map((p, idx) => (
            <p key={idx} className="text-pretty text-sm leading-relaxed text-muted-foreground">
              {p}
            </p>
          ))}
        </div>
        {section.code ? (
          <div className="pt-2">
            <CodeSnippet language={section.code.language} title={section.code.title} snippet={section.code.snippet} />
          </div>
        ) : null}
      </div>
    </section>
  );
}
