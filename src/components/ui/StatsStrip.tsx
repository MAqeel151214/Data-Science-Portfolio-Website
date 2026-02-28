import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const STATS = [
  { value: 3, suffix: "+", label: "Case Studies" },
  { value: 22, suffix: "%", label: "Efficiency Gains" },
  { value: 4, suffix: "", label: "Teams Served" },
  { value: 95, suffix: "%", label: "Model Accuracy" },
];

/**
 * Animated statistics strip that counts up on scroll.
 */
export default function StatsStrip({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <div
      ref={ref}
      className={`grid grid-cols-2 gap-8 md:grid-cols-4 ${className}`}
    >
      {STATS.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: i * 0.12, ease: "easeOut" }}
          className="group relative text-center"
        >
          <div className="relative">
            <motion.span
              className="block font-serif text-5xl font-extrabold tracking-tight text-primary md:text-6xl"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.3, delay: i * 0.12 }}
            >
              <CountUp end={stat.value} inView={inView} />
              {stat.suffix}
            </motion.span>
            <div className="absolute -inset-4 -z-10 rounded-2xl bg-primary/5 opacity-0 transition-opacity group-hover:opacity-100" />
          </div>
          <p className="mt-2 text-sm font-medium text-muted-foreground">
            {stat.label}
          </p>
        </motion.div>
      ))}
    </div>
  );
}

function CountUp({ end, inView }: { end: number; inView: boolean }) {
  const nodeRef = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  if (inView && !hasAnimated.current && nodeRef.current) {
    hasAnimated.current = true;
    const duration = 1200;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      if (nodeRef.current) {
        nodeRef.current.textContent = String(Math.round(eased * end));
      }
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  return <span ref={nodeRef}>0</span>;
}
