import { useEffect, useMemo, useState } from "react";
import { useLocation, useMatch, useNavigate } from "react-router-dom";
import { CommandDialog, CommandEmpty, CommandGroup, CommandItem, CommandList } from "@/components/ui/command";
import { Badge } from "@/components/ui/badge";
import { CASE_STUDIES, getCaseStudyBySlug } from "@/content/caseStudies";
import { ArrowRight, FileText, Home, Layers, Briefcase } from "lucide-react";

function isKCommand(e: KeyboardEvent) {
  const key = e.key.toLowerCase();
  return (key === "k") && (e.metaKey || e.ctrlKey);
}

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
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

  const go = (to: string) => {
    setOpen(false);
    // If only hash changes on same path, force navigation so our hash-scroll effect triggers.
    if (to.startsWith(location.pathname) && to.includes("#")) {
      navigate(to, { replace: false });
      return;
    }
    navigate(to);
  };

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <div className="flex items-center justify-between px-3 pt-3">
        <div className="flex items-center gap-2">
          <Badge variant="secondary">Command</Badge>
          <span className="text-xs text-muted-foreground">Jump to work, case studies, and sections</span>
        </div>
      </div>
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>

        <CommandGroup heading="Navigation">
          <CommandItem onSelect={() => go("/")}
          >
            <Home className="mr-2 h-4 w-4" />
            Home
            <ArrowRight className="ml-auto h-4 w-4 text-muted-foreground" />
          </CommandItem>
          <CommandItem onSelect={() => go("/work")}
          >
            <Briefcase className="mr-2 h-4 w-4" />
            Work
            <ArrowRight className="ml-auto h-4 w-4 text-muted-foreground" />
          </CommandItem>
        </CommandGroup>

        <CommandGroup heading="Case studies">
          {CASE_STUDIES.map((cs) => (
            <CommandItem key={cs.slug} onSelect={() => go(`/work/${cs.slug}`)}>
              <FileText className="mr-2 h-4 w-4" />
              <span className="truncate">{cs.title}</span>
              <span className="ml-auto text-xs text-muted-foreground">{cs.hook.roiHeadline}</span>
            </CommandItem>
          ))}
        </CommandGroup>

        {current ? (
          <CommandGroup heading="On this page">
            {sectionItems.map((s) => (
              <CommandItem key={s.id} onSelect={() => go(`/work/${current.slug}#${encodeURIComponent(s.id)}`)}>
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
