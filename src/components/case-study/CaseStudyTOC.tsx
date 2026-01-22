import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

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
    <Card>
      <CardHeader className="space-y-2">
        <Badge variant="secondary">On this page</Badge>
        <CardTitle className="text-sm font-medium">Table of contents</CardTitle>
      </CardHeader>
      <CardContent>
        <nav aria-label="Table of contents" className="space-y-2">
          {items.map((item) => {
            const active = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={cn(
                  "block rounded-md px-2 py-1 text-sm transition-colors",
                  active ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
                )}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="truncate">{item.label}</span>
                  {item.eyebrow ? (
                    <span className={cn("text-[11px]", active ? "text-accent-foreground/80" : "text-muted-foreground")}>{item.eyebrow}</span>
                  ) : null}
                </div>
              </a>
            );
          })}
        </nav>
      </CardContent>
    </Card>
  );
}
