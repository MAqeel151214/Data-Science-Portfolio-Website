import { cn } from "@/lib/utils";

export type TocItem = {
  id: string;
  label: string;
  eyebrow?: string;
};

export default function CaseStudyTOC({
  items,
  activeId,
}: {
  items: TocItem[];
  activeId: string | null;
}) {
  return (
    <nav aria-label="Table of contents" className="relative">
      <ul className="space-y-4 border-l border-border pl-4">
        {items.map((item) => {
          const active = activeId === item.id;
          return (
            <li key={item.id} className="relative">
              {active && (
                <div
                  className="absolute -left-[17px] top-1 h-4 w-[2px] bg-primary rounded-full"
                  aria-hidden="true"
                />
              )}
              <a
                href={`#${item.id}`}
                className={cn(
                  "block text-sm transition-colors",
                  active
                    ? "font-medium text-primary"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <span className="block truncate">{item.label}</span>
                {item.eyebrow && (
                  <span className="mt-0.5 block text-[10px] uppercase tracking-wider text-muted-foreground/70">
                    {item.eyebrow}
                  </span>
                )}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
