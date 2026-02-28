import { cn } from "@/lib/utils";

const ITEMS = [
  "Python", "SQL", "TensorFlow", "PyTorch", "React", "TypeScript",
  "Scikit-learn", "Pandas", "Docker", "MLflow", "dbt", "Airflow",
  "Spark", "BigQuery", "PostgreSQL", "Redis", "D3.js", "Recharts",
  "Kubernetes", "FastAPI", "LangChain", "Hugging Face",
];

/**
 * An infinite-scrolling marquee ticker showing tech stack items.
 */
export default function TechMarquee({ className }: { className?: string }) {
  // duplicate to create seamless loop
  const doubled = [...ITEMS, ...ITEMS];

  return (
    <div className={cn("relative overflow-hidden", className)}>
      {/* Fade edges */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent" />

      <div className="flex animate-marquee whitespace-nowrap">
        {doubled.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="mx-4 inline-flex items-center rounded-full border border-border/50 bg-secondary/40 px-4 py-2 text-sm font-medium text-muted-foreground backdrop-blur-sm transition-colors hover:border-primary/30 hover:text-primary"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
