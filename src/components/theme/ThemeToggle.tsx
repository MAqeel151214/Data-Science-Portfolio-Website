import { Switch } from "@/components/ui/switch";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  const isDark = mounted ? theme === "dark" : true;

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <motion.div
        aria-hidden
        className="grid place-items-center text-muted-foreground"
        animate={{ opacity: isDark ? 0.55 : 1, scale: isDark ? 0.95 : 1 }}
        transition={{ type: "spring", stiffness: 380, damping: 26 }}
      >
        <Sun className="h-4 w-4" />
      </motion.div>

      <Tooltip>
        <TooltipTrigger asChild>
          <Switch
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
            checked={!isDark}
            onCheckedChange={(checked) => setTheme(checked ? "light" : "dark")}
          />
        </TooltipTrigger>
        <TooltipContent>
          <p>{isDark ? "Switch to light theme" : "Switch to dark theme"}</p>
        </TooltipContent>
      </Tooltip>

      <motion.div
        aria-hidden
        className="grid place-items-center text-muted-foreground"
        animate={{ opacity: isDark ? 1 : 0.55, scale: isDark ? 1 : 0.95 }}
        transition={{ type: "spring", stiffness: 380, damping: 26 }}
      >
        <Moon className="h-4 w-4" />
      </motion.div>
    </div>
  );
}
