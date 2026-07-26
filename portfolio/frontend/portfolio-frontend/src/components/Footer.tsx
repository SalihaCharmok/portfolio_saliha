import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import {
  ArrowUp,
  ArrowUpRight,
  Mail,
  MapPin,
  Sparkles,
} from "lucide-react"

export default function Footer() {
  return (
    <footer className="relative overflow-hidden mt-auto border-t border-border bg-card/90 backdrop-blur-xl text-foreground">
      <div className="pointer-events-none absolute inset-0 opacity-90">
        <div className="absolute -top-20 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/15 blur-2xl" />
        <div className="absolute -bottom-20 left-[-120px] h-72 w-72 rounded-full bg-primary/10 blur-2xl" />
        <div className="absolute -bottom-24 right-[-140px] h-72 w-72 rounded-full bg-primary/12 blur-2xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 pt-14 pb-10">
        <div className="grid gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-muted/50 border border-border grid place-items-center">
                <Sparkles className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-lg leading-tight text-transparent bg-clip-text bg-linear-to-r from-primary to-light">
                  Saliha Charmok
                </p>
                <p className="text-muted-foreground text-sm">
                  Moderne Websites für kleine Unternehmen in der Schweiz
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-3 text-foreground">
              <div className="flex items-center gap-3 text-sm">
                <Mail className="w-4 h-4 shrink-0 text-muted-foreground" aria-hidden />
                <a
                  className="text-foreground underline decoration-primary/45 underline-offset-4 hover:text-primary hover:decoration-primary"
                  href="mailto:charmok.saliha@hotmail.com"
                >
                  charmok.saliha@hotmail.com
                </a>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="w-4 h-4 shrink-0 text-muted-foreground" aria-hidden />
                <span className="text-muted-foreground">Remote / Schweiz</span>
              </div>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <Button asChild variant="secondary" className="justify-center">
                <a href="/#contact">
                  Anfrage starten <ArrowUpRight className="ml-2 w-4 h-4" />
                </a>
              </Button>
              <Button asChild variant="ghost">
                <a href="/#projects">Projekte ansehen</a>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-7 grid gap-10 sm:grid-cols-2">
            <div>
              <p className="font-semibold mb-3 text-transparent bg-clip-text bg-linear-to-r from-primary to-light">
                Seiten
              </p>
              <div className="space-y-2">
                <a className="block text-sm text-foreground/95 hover:text-primary transition-colors" href="/#hero">
                  Start
                </a>
                <a className="block text-sm text-foreground/95 hover:text-primary transition-colors" href="/#services">
                  Leistungen
                </a>
                <a className="block text-sm text-foreground/95 hover:text-primary transition-colors" href="/#trust">
                  Warum ich
                </a>
                <a className="block text-sm text-foreground/95 hover:text-primary transition-colors" href="/#projects">
                  Projekte
                </a>
                <a className="block text-sm text-foreground/95 hover:text-primary transition-colors" href="/#contact">
                  Kontakt
                </a>
                <Link
                  className="block text-sm text-foreground/95 hover:text-primary transition-colors"
                  to="/impressum"
                >
                  Impressum
                </Link>
                <Link
                  className="block text-sm text-foreground/95 hover:text-primary transition-colors"
                  to="/datenschutz"
                >
                  Datenschutz
                </Link>
              </div>
            </div>

            <div>
              <p className="font-semibold mb-3 text-transparent bg-clip-text bg-linear-to-r from-primary to-light">
                Schnellzugriff
              </p>
              <div className="space-y-3">
                <a
                  className="flex items-center justify-between gap-3 text-sm rounded-lg bg-muted/35 border border-border px-3 py-2 text-foreground hover:bg-muted/55 hover:border-primary/25 transition-colors"
                  href="mailto:charmok.saliha@hotmail.com"
                >
                  <span>E-Mail schreiben</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0 text-muted-foreground" aria-hidden />
                </a>

                <a
                  className="flex items-center justify-between gap-3 text-sm rounded-lg bg-muted/35 border border-border px-3 py-2 text-foreground hover:bg-muted/55 hover:border-primary/25 transition-colors"
                  href="/#hero"
                >
                  <span>Nach oben</span>
                  <ArrowUp className="w-4 h-4 shrink-0 text-muted-foreground" aria-hidden />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="relative mt-12 pt-6 border-t border-border flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
          <p className="text-sm text-foreground">
            &copy; 2026 Saliha – Alle Rechte vorbehalten
          </p>
          <p className="text-xs text-muted-foreground max-w-md text-right sm:text-left">
            Persönlich gestaltet und entwickelt – für kleine Unternehmen in der
            Schweiz.
          </p>
        </div>
      </div>
    </footer>
  )
}