import type { CaseStudySection as CaseStudySectionType } from "@/content/caseStudies";
import CodeSnippet from "@/components/case-study/CodeSnippet";

export default function CaseStudySection({ section }: { section: CaseStudySectionType }) {
  return (
    <section id={section.id} className="scroll-mt-32">
      <div className="space-y-6">
        <header className="space-y-2">
          {section.eyebrow && (
            <span className="block text-xs font-semibold uppercase tracking-widest text-primary">
              {section.eyebrow}
            </span>
          )}
          <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            {section.title}
          </h2>
        </header>

        <div className="space-y-6 text-lg leading-relaxed text-muted-foreground/90">
          {section.body.map((p, idx) => (
            <p key={idx} className="text-pretty">
              {p}
            </p>
          ))}
        </div>

        {section.code && (
          <div className="mt-8 overflow-hidden rounded-lg border bg-muted/30">
            <CodeSnippet
              language={section.code.language}
              title={section.code.title}
              snippet={section.code.snippet}
            />
          </div>
        )}
      </div>
    </section>
  );
}
