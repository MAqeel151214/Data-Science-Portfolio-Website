import { useEffect, useRef, useState } from "react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&";

/**
 * Text that scrambles through random characters before revealing.
 * Great for hero text, headings, and dramatic reveals.
 */
export default function TextScramble({
  text,
  className = "",
  speed = 30,
  delay = 0,
}: {
  text: string;
  className?: string;
  speed?: number;
  delay?: number;
}) {
  const [displayed, setDisplayed] = useState(text);
  const hasTriggered = useRef(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasTriggered.current) {
          hasTriggered.current = true;

          setTimeout(() => {
            let iteration = 0;
            const maxIterations = text.length;

            const interval = setInterval(() => {
              setDisplayed(
                text
                  .split("")
                  .map((char, i) => {
                    if (char === " ") return " ";
                    if (i < iteration) return text[i];
                    return CHARS[Math.floor(Math.random() * CHARS.length)];
                  })
                  .join("")
              );

              iteration += 1 / 2;
              if (iteration >= maxIterations) {
                clearInterval(interval);
                setDisplayed(text);
              }
            }, speed);
          }, delay);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [text, speed, delay]);

  return (
    <span ref={ref} className={className}>
      {displayed}
    </span>
  );
}
