import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Home } from "lucide-react";

const GLITCH_CHARS = "!@#$%^&*()_+-=[]{}|;':\",./<>?`~";

function GlitchText({ text, className = "" }: { text: string; className?: string }) {
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    const interval = setInterval(() => {
      setDisplay(
        text
          .split("")
          .map((char) =>
            Math.random() < 0.08
              ? GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)]
              : char
          )
          .join("")
      );
    }, 80);
    return () => clearInterval(interval);
  }, [text]);

  return <span className={className}>{display}</span>;
}

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background">
      {/* Giant background 404 */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center select-none">
        <span className="text-[20rem] font-extrabold leading-none tracking-tighter text-primary/[0.03] md:text-[30rem]">
          404
        </span>
      </div>

      {/* Scan line overlay */}
      <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(0,0,0,0.02)_2px,rgba(0,0,0,0.02)_4px)]" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-10 flex flex-col items-center gap-8 px-6 text-center"
      >
        <div className="relative">
          <h1 className="font-serif text-8xl font-extrabold tracking-tighter text-primary md:text-9xl">
            <GlitchText text="404" />
          </h1>
          {/* Glitch layers */}
          <h1
            className="absolute inset-0 font-serif text-8xl font-extrabold tracking-tighter text-destructive/20 md:text-9xl"
            style={{ clipPath: "inset(20% 0 40% 0)", transform: "translate(-3px, 0)" }}
            aria-hidden
          >
            404
          </h1>
          <h1
            className="absolute inset-0 font-serif text-8xl font-extrabold tracking-tighter text-blue-500/20 md:text-9xl"
            style={{ clipPath: "inset(60% 0 5% 0)", transform: "translate(3px, 0)" }}
            aria-hidden
          >
            404
          </h1>
        </div>

        <div className="max-w-md space-y-4">
          <p className="text-xl font-medium text-foreground md:text-2xl">
            Page not found
          </p>
          <p className="font-mono text-sm text-muted-foreground">
            <span className="text-destructive">Error</span>: The route{" "}
            <code className="rounded bg-secondary px-2 py-0.5 text-xs">{location.pathname}</code>{" "}
            does not exist in this namespace.
          </p>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
          <Button asChild size="lg" className="group rounded-full px-8">
            <Link to="/">
              <Home className="mr-2 h-4 w-4" />
              Return Home
            </Link>
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="rounded-full border-2 px-8"
            onClick={() => window.history.back()}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Go Back
          </Button>
        </div>
      </motion.div>
    </div>
  );
};

export default NotFound;
