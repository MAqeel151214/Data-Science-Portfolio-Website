import { useCallback, useEffect, useRef, useState } from "react";
import type { PropsWithChildren, MouseEvent as ReactMouseEvent } from "react";

/**
 * A container that renders a radial spotlight gradient that follows the mouse.
 * Great for hero sections and large CTA areas.
 */
export default function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(120,119,198,0.08)",
  spotlightSize = 600,
}: PropsWithChildren<{
  className?: string;
  spotlightColor?: string;
  spotlightSize?: number;
}>) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: -1000, y: -1000 });
  const [isHovering, setIsHovering] = useState(false);

  const handleMove = useCallback((e: ReactMouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  }, []);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMove}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      className={`relative overflow-hidden ${className}`}
      style={{ isolation: "isolate" }}
    >
      {/* Spotlight overlay */}
      <div
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-500"
        style={{
          opacity: isHovering ? 1 : 0,
          background: `radial-gradient(${spotlightSize}px circle at ${pos.x}px ${pos.y}px, ${spotlightColor}, transparent 80%)`,
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
