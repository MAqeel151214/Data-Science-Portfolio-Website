import type { CaseStudy } from "@/content/caseStudies";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import TimeSeriesModule, {
  type TimeSeriesModuleConfig,
  type TimeSeriesPoint,
} from "@/components/case-study/viz/TimeSeriesModule";

function getDefaultModule(caseStudy: CaseStudy): {
  data: TimeSeriesPoint[];
  config: TimeSeriesModuleConfig;
} | null {
  if (caseStudy.slug !== "retention-forecast") return null;

  const data: TimeSeriesPoint[] = Array.from({ length: 12 }).map((_, i) => {
    const month = i + 1;
    // lightweight deterministic curve (placeholder) so we can swap to D3 later.
    const base = 0.86 - i * 0.018;
    const upside = base + 0.03;
    const downside = base - 0.035;
    return {
      x: `M${month}`,
      base: Math.max(0.5, Number(base.toFixed(3))),
      upside: Math.max(0.5, Number(upside.toFixed(3))),
      downside: Math.max(0.5, Number(downside.toFixed(3))),
    };
  });

  const config: TimeSeriesModuleConfig = {
    title: "Retention scenarios",
    description: "Base / upside / downside survival curve (demo stub).",
    xKey: "x",
    yDomain: [0.5, 1],
    series: [
      { key: "base", label: "Base", tone: "primary" },
      { key: "upside", label: "Upside", tone: "muted" },
      { key: "downside", label: "Downside", tone: "muted" },
    ],
  };

  return { data, config };
}

export default function VisualizationRail({ caseStudy }: { caseStudy: CaseStudy }) {
  const module = getDefaultModule(caseStudy);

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
          {module ? (
            <TimeSeriesModule data={module.data} config={module.config} />
          ) : (
            <div className="rounded-md border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Reserved</div>
              <div className="mt-1 text-sm font-medium">{caseStudy.title}</div>
            </div>
          )}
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

