import type { PropsWithChildren } from "react";
import { motion } from "framer-motion";

/**
 * Wraps children with a 3D tilt effect on hover.
 * Uses CSS perspective + Framer Motion for smooth rotation.
 */
export default function TiltCard({
  children,
  className = "",
  maxRotation = 6,
}: PropsWithChildren<{ className?: string; maxRotation?: number }>) {
  return (
    <motion.div
      className={className}
      style={{ perspective: 800 }}
      whileHover="hover"
      initial="rest"
    >
      <motion.div
        variants={{
          rest: { rotateX: 0, rotateY: 0, scale: 1 },
          hover: { scale: 1.02 },
        }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        onPointerMove={(e) => {
          const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          const rotateY = ((x - rect.width / 2) / rect.width) * maxRotation;
          const rotateX = ((rect.height / 2 - y) / rect.height) * maxRotation;
          (e.currentTarget as HTMLElement).style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        }}
        onPointerLeave={(e) => {
          (e.currentTarget as HTMLElement).style.transform =
            "perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)";
        }}
        style={{ transformStyle: "preserve-3d", transition: "transform 0.3s ease" }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
