import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
    <Card>
      <CardHeader className="space-y-2">
        <div className="flex items-center justify-between gap-3">
          <CardTitle className="text-sm font-medium">{title ?? "Code"}</CardTitle>
          <Badge variant="secondary" className="font-mono text-[11px]">
            {language}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <pre className="overflow-x-auto rounded-md border bg-muted/40 p-4 text-sm leading-relaxed">
          <code>{snippet}</code>
        </pre>
      </CardContent>
    </Card>
  );
}
