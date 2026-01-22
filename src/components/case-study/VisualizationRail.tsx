import type { CaseStudy } from "@/content/caseStudies";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function VisualizationRail({ caseStudy }: { caseStudy: CaseStudy }) {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="space-y-2">
          <Badge variant="secondary">Interactive demo</Badge>
          <CardTitle className="text-sm font-medium">Visualization rail</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            This is a dedicated container for a future D3/Recharts module (scenario sliders, uncertainty bands, cohort curves).
          </p>
          <div className="rounded-md border bg-muted/30 p-4">
            <div className="text-xs text-muted-foreground">Reserved</div>
            <div className="mt-1 text-sm font-medium">{caseStudy.title}</div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-medium">Implementation notes</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm text-muted-foreground">Use this rail for charts, controls, and “what changed?” annotations.</p>
          <Separator />
          <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
            <li>Keep visuals responsive and self-contained.</li>
            <li>Prefer deterministic inputs for shareable links.</li>
            <li>Pair every viz with a business takeaway.</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
