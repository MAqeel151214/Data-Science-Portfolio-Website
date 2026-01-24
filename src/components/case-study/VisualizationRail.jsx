import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import TimeSeriesModule from "@/components/case-study/viz/TimeSeriesModule";

function getDefaultModule(caseStudy) {
  if (caseStudy.slug !== "urban-mobility-dash") return null;

  const data = Array.from({ length: 12 }).map((_, i) => {
    const month = i + 1;
    const base = 18 - i * 0.6; // minutes
    const busLane = base - 2;
    const signalTune = base - 1;
    return {
      x: `Month ${month}`,
      base,
      busLane: Math.max(10, Number(busLane.toFixed(1))),
      signalTune: Math.max(11, Number(signalTune.toFixed(1))),
    };
  });

  const config = {
    title: "Peak-hour travel time",
    description: "Scenario sketch for a priority bus corridor (demo stub).",
    xKey: "x",
    yDomain: [10, 20],
    yTickFormatter: (v) => `${v}m`,
    series: [
      { key: "base", label: "Current", tone: "muted" },
      { key: "busLane", label: "Bus-only lane", tone: "primary" },
      { key: "signalTune", label: "Signal retiming", tone: "muted" },
    ],
  };

  return { data, config };
}

export default function VisualizationRail({ caseStudy }) {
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
            A slot for charts, controls, and what-if explorations. Swap in your preferred D3/Recharts modules.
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
