import { Badge } from "@/components/ui/badge";

export default function CodeSnippet({
  language,
  title,
  snippet,
}: {
  language: string;
  title?: string;
  snippet: string;
}) {
  return (
    <div className="rounded-lg border bg-card text-card-foreground shadow-sm">
      <div className="flex items-center justify-between border-b bg-muted/20 px-4 py-3">
        <span className="font-mono text-xs font-medium text-muted-foreground">{title ?? "Code"}</span>
        <Badge variant="outline" className="h-5 px-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
          {language}
        </Badge>
      </div>
      <div className="overflow-x-auto bg-muted/5 p-4">
        <pre className="text-sm font-mono leading-relaxed text-foreground/90">
          <code>{snippet}</code>
        </pre>
      </div>
    </div>
  );
}
