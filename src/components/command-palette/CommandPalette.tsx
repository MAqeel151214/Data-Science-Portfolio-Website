import { useEffect, useMemo, useState } from "react";
import { useLocation, useMatch, useNavigate } from "react-router-dom";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { Badge } from "@/components/ui/badge";
import { CASE_STUDIES, getCaseStudyBySlug } from "@/content/caseStudies";
import { ArrowRight, FileText, Home, Layers, Briefcase, Info, Clock } from "lucide-react";

type RecentItem = {
  id: string;
  label: string;
  to: string;
  kind: "nav" | "caseStudy" | "section";
};

const STORAGE = {
  recent: "cmdk:recent",
  lastQuery: "cmdk:lastQuery",
} as const;

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore
  }
}

function isKCommand(e: KeyboardEvent) {
  const key = e.key.toLowerCase();
  return (key === "k") && (e.metaKey || e.ctrlKey);
}

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState<string>(() => safeRead(STORAGE.lastQuery, ""));
  const [recent, setRecent] = useState<RecentItem[]>(() => safeRead(STORAGE.recent, [] as RecentItem[]));
  const navigate = useNavigate();
  const location = useLocation();
  const match = useMatch("/work/:slug");

  const currentSlug = match?.params?.slug;
  const current = currentSlug ? getCaseStudyBySlug(currentSlug) : undefined;

  const sectionItems = useMemo(() => {
    if (!current) return [] as Array<{ id: string; label: string }>;
    return current.sections.map((s) => ({ id: s.id, label: s.title }));
  }, [current]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!isKCommand(e)) return;
      e.preventDefault();
      setOpen(true);
    };

    const onExternalOpen = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("lovable:command-palette", onExternalOpen as EventListener);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("lovable:command-palette", onExternalOpen as EventListener);
    };
  }, []);

  useEffect(() => {
    safeWrite(STORAGE.lastQuery, query);
  }, [query]);

  useEffect(() => {
    safeWrite(STORAGE.recent, recent);
  }, [recent]);

  const pushRecent = (item: RecentItem) => {
    setRecent((prev) => {
      const next = [item, ...prev.filter((p) => p.id !== item.id)].slice(0, 6);
      return next;
    });
  };

  const go = (to: string, recentItem?: RecentItem) => {
    setOpen(false);
    if (recentItem) pushRecent(recentItem);
    // If only hash changes on same path, force navigation so our hash-scroll effect triggers.
    if (to.startsWith(location.pathname) && to.includes("#")) {
      navigate(to, { replace: false });
      return;
    }
    navigate(to);
  };

  const caseStudyAliases = useMemo(() => {
    const bySlug: Record<string, string[]> = {
      "retention-forecast": ["retention", "churn", "cohorts", "survival", "nrr", "revenue"],
      "fraud-triage": ["fraud", "risk", "triage", "ranking", "analyst"],
      "llm-eval-harness": ["llm", "eval", "evaluation", "benchmark", "harness", "prompt"],
    };
    return bySlug;
  }, []);

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <div className="flex items-center justify-between px-3 pt-3">
        <div className="flex items-center gap-2">
          <Badge variant="secondary">Command</Badge>
          <span className="text-xs text-muted-foreground">Jump to work, case studies, and sections</span>
        </div>
      </div>
      <CommandInput placeholder="Search…" value={query} onValueChange={setQuery} />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>

        {recent.length ? (
          <>
            <CommandGroup heading="Recent">
              {recent.map((r) => (
                <CommandItem key={r.id} value={`${r.label} ${r.to}`} onSelect={() => go(r.to)}>
                  <Clock className="mr-2 h-4 w-4" />
                  <span className="truncate">{r.label}</span>
                  <span className="ml-auto text-xs text-muted-foreground">{r.kind}</span>
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandSeparator />
          </>
        ) : null}

        <CommandGroup heading="Navigation">
          <CommandItem onSelect={() => go("/", { id: "nav:/", label: "Home", to: "/", kind: "nav" })}>
            <Home className="mr-2 h-4 w-4" />
            Home
            <ArrowRight className="ml-auto h-4 w-4 text-muted-foreground" />
          </CommandItem>
          <CommandItem onSelect={() => go("/work", { id: "nav:/work", label: "Work", to: "/work", kind: "nav" })}>
            <Briefcase className="mr-2 h-4 w-4" />
            Work
            <ArrowRight className="ml-auto h-4 w-4 text-muted-foreground" />
          </CommandItem>
          <CommandItem onSelect={() => go("/about", { id: "nav:/about", label: "About", to: "/about", kind: "nav" })}>
            <Info className="mr-2 h-4 w-4" />
            About
            <ArrowRight className="ml-auto h-4 w-4 text-muted-foreground" />
          </CommandItem>
          <CommandItem
            onSelect={() =>
              go("/resume", {
                id: "nav:/resume",
                label: "Resume",
                to: "/resume",
                kind: "nav",
              })
            }
          >
            <FileText className="mr-2 h-4 w-4" />
            Resume
            <ArrowRight className="ml-auto h-4 w-4 text-muted-foreground" />
          </CommandItem>
          <CommandItem
            onSelect={() =>
              go("/contact", {
                id: "nav:/contact",
                label: "Contact",
                to: "/contact",
                kind: "nav",
              })
            }
          >
            <FileText className="mr-2 h-4 w-4" />
            Contact
            <ArrowRight className="ml-auto h-4 w-4 text-muted-foreground" />
          </CommandItem>
        </CommandGroup>

        <CommandGroup heading="Case studies">
          {CASE_STUDIES.map((cs) => (
            <CommandItem
              key={cs.slug}
              value={`${cs.title} ${cs.slug} ${cs.tags.join(" ")} ${(caseStudyAliases[cs.slug] ?? []).join(" ")}`}
              onSelect={() =>
                go(`/work/${cs.slug}`, {
                  id: `cs:${cs.slug}`,
                  label: cs.title,
                  to: `/work/${cs.slug}`,
                  kind: "caseStudy",
                })
              }
            >
              <FileText className="mr-2 h-4 w-4" />
              <span className="truncate">{cs.title}</span>
              <span className="ml-auto text-xs text-muted-foreground">{cs.hook.roiHeadline}</span>
            </CommandItem>
          ))}
        </CommandGroup>

        {current ? (
          <CommandGroup heading="On this page">
            {sectionItems.map((s) => (
              <CommandItem
                key={s.id}
                value={`${s.label} ${s.id} section ${current.title}`}
                onSelect={() =>
                  go(`/work/${current.slug}#${encodeURIComponent(s.id)}`, {
                    id: `sec:${current.slug}:${s.id}`,
                    label: s.label,
                    to: `/work/${current.slug}#${encodeURIComponent(s.id)}`,
                    kind: "section",
                  })
                }
              >
                <Layers className="mr-2 h-4 w-4" />
                <span className="truncate">{s.label}</span>
                <span className="ml-auto text-xs text-muted-foreground">Section</span>
              </CommandItem>
            ))}
          </CommandGroup>
        ) : null}
      </CommandList>
    </CommandDialog>
  );
}

