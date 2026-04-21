import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Heart } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

const socials = [
  { href: "#", icon: Github, label: "GitHub" },
  { href: "#", icon: Linkedin, label: "LinkedIn" },
  { href: "mailto:hello@example.com", icon: Mail, label: "Email" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-border/40 bg-secondary/20">
      {/* Decorative gradient */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary/[0.02] to-transparent" />

      <div className="container relative py-16 md:py-24">
        <div className="flex flex-col items-center gap-10 md:flex-row md:justify-between">
          {/* Brand + tagline */}
          <div className="flex flex-col items-center gap-4 md:items-start">
            <Link
              to="/"
              className="font-serif text-xl font-bold tracking-tight text-primary transition-opacity hover:opacity-80 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Data Narrative Studio
            </Link>
            <p className="max-w-xs text-center text-sm text-muted-foreground/60 md:text-left">
              Decision-ready data stories, technical rigor, and measurable impact.
            </p>
          </div>

          {/* Navigation */}
          <nav className="flex flex-wrap justify-center gap-x-8 gap-y-2">
            {[
              { to: "/work", label: "Work" },
              { to: "/about", label: "About" },
              { to: "/resume", label: "Resume" },
              { to: "/contact", label: "Contact" },
            ].map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-sm font-semibold text-muted-foreground transition-colors hover:text-primary hover:underline underline-offset-4 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Social icons */}
          <div className="flex items-center gap-3">
            {socials.map((s) => (
              <Tooltip key={s.label}>
                <TooltipTrigger asChild>
                  <motion.a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    whileHover={{ scale: 1.15, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="grid h-10 w-10 place-items-center rounded-full border border-border/50 text-muted-foreground transition-colors hover:border-primary/30 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    onClick={s.href === "#" ? (e) => e.preventDefault() : undefined}
                  >
                    <s.icon className="h-4 w-4" />
                  </motion.a>
                </TooltipTrigger>
                <TooltipContent side="top">
                  <p>{s.label}</p>
                </TooltipContent>
              </Tooltip>
            ))}
          </div>
        </div>

        {/* Bottom line */}
        <div className="mt-12 flex flex-col items-center gap-2 border-t border-border/30 pt-8 text-center text-xs text-muted-foreground/50">
          <p className="flex items-center gap-1">
            Built with <Heart className="h-3 w-3 text-destructive/70" /> by{" "}
            <a
              href="https://github.com/MAqeel151214"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-foreground/70 underline-offset-4 hover:underline"
            >
              MAqeel151214
            </a>
          </p>
          <p>&copy; {year} Data Narrative Studio. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
