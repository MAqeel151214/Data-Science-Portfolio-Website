import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export type TimeSeriesPoint = Record<string, number | string | null | undefined>;

export type TimeSeriesSeries = {
  key: string;
  label: string;
  tone?: "primary" | "muted";
};

export type TimeSeriesModuleConfig = {
  title: string;
  description?: string;
  xKey: string;
  series: TimeSeriesSeries[];
  yDomain?: [number, number];
  yTickFormatter?: (v: number) => string;
};

function strokeForTone(tone: TimeSeriesSeries["tone"]) {
  // Use design tokens via CSS variables (no hardcoded Tailwind colors)
  if (tone === "primary") return "hsl(var(--primary))";
  return "hsl(var(--muted-foreground))";
}

export default function TimeSeriesModule({
  data,
  config,
  className,
}: {
  data: TimeSeriesPoint[];
  config: TimeSeriesModuleConfig;
  className?: string;
}) {
  return (
    <Card className={cn("overflow-hidden", className)}>
      <CardHeader className="space-y-1">
        <CardTitle className="text-sm font-medium">{config.title}</CardTitle>
        {config.description ? <p className="text-xs text-muted-foreground">{config.description}</p> : null}
      </CardHeader>
      <CardContent className="h-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
            <CartesianGrid stroke="hsl(var(--border))" strokeDasharray="3 3" />
            <XAxis
              dataKey={config.xKey}
              tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }}
              axisLine={{ stroke: "hsl(var(--border))" }}
              tickLine={{ stroke: "hsl(var(--border))" }}
            />
            <YAxis
              domain={config.yDomain}
              tickFormatter={config.yTickFormatter}
              tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }}
              axisLine={{ stroke: "hsl(var(--border))" }}
              tickLine={{ stroke: "hsl(var(--border))" }}
            />
            <Tooltip
              contentStyle={{
                background: "hsl(var(--popover))",
                border: "1px solid hsl(var(--border))",
                color: "hsl(var(--popover-foreground))",
                fontSize: 12,
              }}
              labelStyle={{ color: "hsl(var(--muted-foreground))" }}
            />
            <Legend wrapperStyle={{ fontSize: 11, color: "hsl(var(--muted-foreground))" }} />

            {config.series.map((s) => (
              <Line
                key={s.key}
                type="monotone"
                dataKey={s.key}
                name={s.label}
                stroke={strokeForTone(s.tone)}
                strokeWidth={s.tone === "primary" ? 2.25 : 1.5}
                dot={false}
                isAnimationActive
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
