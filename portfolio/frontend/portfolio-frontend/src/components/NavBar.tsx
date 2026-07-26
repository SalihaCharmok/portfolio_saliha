import { Link } from "react-router-dom"
// import logo from "@/assets/logo.svg"

export default function NavBar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 border-b border-border/70 bg-background/80 backdrop-blur-xl supports-backdrop-filter:bg-background/65">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <Link to="/" className="leading-tight text-left hover:opacity-90 transition-opacity">
            <p className="text-2xl font-bold tracking-tight text-transparent bg-clip-text bg-linear-to-r from-primary to-light">
              Saliha Charmok
            </p>
            <p className="text-xs text-muted-foreground -mt-0.5">UI/UX & Webentwicklung</p>
          </Link>
        </div>

        <div className="flex flex-wrap justify-end gap-x-6 gap-y-2 text-sm font-medium">
          <a href="/#hero" className="text-foreground/95 hover:text-primary transition-colors">
            Start
          </a>
          <a href="/#services" className="text-foreground/95 hover:text-primary transition-colors">
            Leistungen
          </a>
          <a href="/#trust" className="text-foreground/95 hover:text-primary transition-colors">
            Warum ich
          </a>
          <a href="/#projects" className="text-foreground/95 hover:text-primary transition-colors">
            Projekte
          </a>
          <a href="/#contact" className="text-foreground/95 hover:text-primary transition-colors">
            Kontakt
          </a>
          <a
            href="/#contact"
            className="rounded-lg bg-primary px-3 py-1.5 text-primary-foreground shadow-sm transition-colors hover:bg-primary/90"
          >
            Erstgespräch
          </a>
        </div>
      </div>
    </nav>
  );
}