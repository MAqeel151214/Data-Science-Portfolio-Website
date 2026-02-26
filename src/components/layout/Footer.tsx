import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-border/40 bg-background py-16 md:py-24">
      <div className="container flex flex-col items-center justify-between gap-8 md:flex-row">
        <div className="flex flex-col items-center gap-6 px-8 text-center md:flex-row md:gap-8 md:px-0 md:text-left">
          <Link to="/" className="font-serif text-xl font-bold tracking-tight text-primary">
            Data Narrative Studio
          </Link>
          <p className="text-sm font-medium leading-loose text-muted-foreground/60">
            Built by{" "}
            <a
              href="#"
              target="_blank"
              rel="noreferrer"
              className="text-foreground decoration-2 underline-offset-4 hover:underline"
            >
              MAqeel151214
            </a>
            .
          </p>
        </div>
        <div className="flex gap-8">
          <Link to="/work" className="text-sm font-semibold text-muted-foreground transition-colors hover:text-primary hover:underline underline-offset-4">
            Work
          </Link>
          <Link to="/about" className="text-sm font-semibold text-muted-foreground transition-colors hover:text-primary hover:underline underline-offset-4">
            About
          </Link>
          <Link to="/contact" className="text-sm font-semibold text-muted-foreground transition-colors hover:text-primary hover:underline underline-offset-4">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
