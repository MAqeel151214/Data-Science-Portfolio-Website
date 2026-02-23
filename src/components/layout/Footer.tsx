import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t bg-muted/40 py-12 md:py-16">
      <div className="container flex flex-col items-center justify-between gap-4 md:flex-row">
        <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
          <Link to="/" className="font-serif text-lg font-bold tracking-tight">
            Data Narrative Studio
          </Link>
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            Built by{" "}
            <a
              href="#"
              target="_blank"
              rel="noreferrer"
              className="font-medium underline underline-offset-4"
            >
              MAqeel151214
            </a>
            . The source code is available on{" "}
            <a
              href="https://github.com/MAqeel151214/data-narrative-studio"
              target="_blank"
              rel="noreferrer"
              className="font-medium underline underline-offset-4"
            >
              GitHub
            </a>
            .
          </p>
        </div>
        <div className="flex gap-4">
          <Link to="/work" className="text-sm font-medium underline-offset-4 hover:underline">
            Work
          </Link>
          <Link to="/about" className="text-sm font-medium underline-offset-4 hover:underline">
            About
          </Link>
          <Link to="/contact" className="text-sm font-medium underline-offset-4 hover:underline">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
