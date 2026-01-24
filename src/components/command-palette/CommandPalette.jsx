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

const STORAGE = {
  recent: "cmdk:recent",
  lastQuery: "cmdk:lastQuery",
};

function safeRead(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function safeWrite(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore
  }
}

function isKCommand(e) {
  const key = e.key.toLowerCase();
  return key === "k" && (e.metaKey || e.ctrlKey);
}

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState(() => safeRead(STORAGE.lastQuery, ""));
  const [recent, setRecent] = useState(() => safeRead(STORAGE.recent, []));
  const navigate = useNavigate();
  const location = useLocation();
  const match = useMatch("/work/:slug");

  const currentSlug = match?.params?.slug;
  const current = currentSlug ? getCaseStudyBySlug(currentSlug) : undefined;

  const sectionItems = useMemo(() => {
    if (!current) return [];
    return current.sections.map((s) => ({ id: s.id, label: s.title }));
  }, [current]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (!isKCommand(e)) return;
      e.preventDefault();
      setOpen(true);
    };

    const onExternalOpen = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("studio:command-palette", onExternalOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("studio:command-palette", onExternalOpen);
    };
  }, []);

  useEffect(() => {
    safeWrite(STORAGE.lastQuery, query);
  }, [query]);

  useEffect(() => {
    safeWrite(STORAGE.recent, recent);
  }, [recent]);

  const pushRecent = (item) => {
    setRecent((prev) => {
      const next = [item, ...prev.filter((p) => p.id !== item.id)].slice(0, 6);
      return next;
    });
  };

  const go = (to, recentItem) => {
    setOpen(false);
    if (recentItem) pushRecent(recentItem);
    if (to.startsWith(location.pathname) && to.includes("#")) {
      navigate(to, { replace: false });
      return;
    }
    navigate(to);
  };

  const caseStudyAliases = useMemo(
    () => ({
      "urban-mobility-dash": ["mobility", "transit", "dashboard", "routes"],
      "supply-chain-simulator": ["supply", "inventory", "simulation", "ops"],
      "renewable-demand-lab": ["energy", "forecast", "renewable", "demand"],
    }),
    [],
  );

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
