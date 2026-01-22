import { NavLink } from "@/components/NavLink";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import ThemeToggle from "@/components/theme/ThemeToggle";
import { Briefcase, FileText, Home, Info, Mail, Search } from "lucide-react";
import { useEffect, useState } from "react";

export default function TopNav() {
  const [kbd, setKbd] = useState<string>("Ctrl K");

  useEffect(() => {
    const isMac = /Mac|iPhone|iPad|iPod/i.test(navigator.platform);
    setKbd(isMac ? "⌘ K" : "Ctrl K");
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center justify-between gap-4">
        <div className="flex items-center gap-1">
          <NavLink
            to="/"
            end
            className={cn(
              "group inline-flex items-center gap-2 rounded-md px-2 py-1 text-sm text-muted-foreground transition-colors hover:text-foreground",
            )}
            activeClassName="text-foreground"
          >
            <Home className="h-4 w-4" />
            <span className="font-medium tracking-tight">Home</span>
          </NavLink>

          <NavLink
            to="/work"
            className={cn(
              "group inline-flex items-center gap-2 rounded-md px-2 py-1 text-sm text-muted-foreground transition-colors hover:text-foreground",
            )}
            activeClassName="text-foreground"
          >
            <Briefcase className="h-4 w-4" />
            <span className="font-medium tracking-tight">Work</span>
          </NavLink>

          <NavLink
            to="/about"
            className={cn(
              "group inline-flex items-center gap-2 rounded-md px-2 py-1 text-sm text-muted-foreground transition-colors hover:text-foreground",
            )}
            activeClassName="text-foreground"
          >
            <Info className="h-4 w-4" />
            <span className="font-medium tracking-tight">About</span>
          </NavLink>

          <NavLink
            to="/resume"
            className={cn(
              "group inline-flex items-center gap-2 rounded-md px-2 py-1 text-sm text-muted-foreground transition-colors hover:text-foreground",
            )}
            activeClassName="text-foreground"
          >
            <FileText className="h-4 w-4" />
            <span className="font-medium tracking-tight">Resume</span>
          </NavLink>

          <NavLink
            to="/contact"
            className={cn(
              "group inline-flex items-center gap-2 rounded-md px-2 py-1 text-sm text-muted-foreground transition-colors hover:text-foreground",
            )}
            activeClassName="text-foreground"
          >
            <Mail className="h-4 w-4" />
            <span className="font-medium tracking-tight">Contact</span>
          </NavLink>
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button
            variant="outline"
            className="group w-[220px] justify-between px-3 text-muted-foreground hover:text-foreground md:w-[280px]"
            onClick={() => window.dispatchEvent(new CustomEvent("lovable:command-palette"))}
          >
            <span className="inline-flex items-center gap-2">
              <Search className="h-4 w-4" />
              <span className="text-sm">Search…</span>
            </span>
            <span className="rounded border bg-muted/30 px-2 py-0.5 text-[11px] font-medium text-muted-foreground transition-colors group-hover:text-foreground">
              {kbd}
            </span>
          </Button>
        </div>
      </div>
    </header>
  );
}

