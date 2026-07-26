import { Button } from "@/components/ui/button";
import {
  ArrowUpRight,
  Palette,
  Smartphone,
  Wrench,
  Sparkles,
  CheckCircle2,
  MousePointerClick,
} from "lucide-react";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden flex flex-col items-center justify-center min-h-[88vh] px-6 pt-28 pb-24 sm:pt-32 sm:pb-28 bg-linear-to-br from-primary/20 via-background to-primary/25"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/25 blur-3xl" />
        <div className="absolute top-40 left-[-120px] h-72 w-72 rounded-full bg-primary/15 blur-3xl" />
        <div className="absolute bottom-[-140px] right-[-140px] h-80 w-80 rounded-full bg-primary/18 blur-3xl" />
      </div>

      <div className="relative w-full max-w-6xl grid items-center gap-12 lg:grid-cols-2 lg:gap-10">
        {/* Linke Spalte – Botschaft & CTAs */}
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left gap-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-primary">
            <Sparkles className="h-3.5 w-3.5" aria-hidden />
            Webdesign · Schweiz
          </span>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
            <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-light">
              Ein erster Eindruck, der bleibt – Websites, die überzeugen und
              neue Anfragen bringen.
            </span>
          </h1>

          <p className="text-muted-foreground max-w-xl text-base sm:text-lg">
            Ich unterstütze Selbstständige und lokale Unternehmen dabei, online
            klarer, moderner und vertrauenswürdiger aufzutreten – vom ersten
            Design bis zur technischen Umsetzung.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto justify-center lg:justify-start">
            <Button asChild>
              <a href="/#contact">
                Kostenlose Erstberatung
                <ArrowUpRight className="ml-2 w-4 h-4" />
              </a>
            </Button>
            <Button asChild variant="secondary">
              <a href="/#projects">
                Projekte ansehen
                <ArrowUpRight className="ml-2 w-4 h-4" />
              </a>
            </Button>
          </div>

          <div className="flex flex-wrap gap-3 justify-center lg:justify-start pt-2">
            <div className="flex items-center gap-2 rounded-xl border border-border bg-muted/40 px-3 py-2">
              <Palette className="w-4 h-4 text-primary" />
              <span className="text-xs font-medium text-foreground">
                Individuelles Design
              </span>
            </div>
            <div className="flex items-center gap-2 rounded-xl border border-border bg-muted/40 px-3 py-2">
              <Smartphone className="w-4 h-4 text-primary" />
              <span className="text-xs font-medium text-foreground">
                Perfekt am Handy
              </span>
            </div>
            <div className="flex items-center gap-2 rounded-xl border border-border bg-muted/40 px-3 py-2">
              <Wrench className="w-4 h-4 text-primary" />
              <span className="text-xs font-medium text-foreground">
                Technik inklusive
              </span>
            </div>
          </div>
        </div>

        {/* Rechte Spalte – kreative Browser-Vorschau */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div
            className="pointer-events-none absolute -inset-6 rounded-[2rem] bg-primary/15 blur-3xl"
            aria-hidden
          />

          {/* Browser-Fenster */}
          <div className="relative rounded-2xl border border-border bg-card/80 backdrop-blur-xl shadow-2xl shadow-black/50 ring-1 ring-primary/20 overflow-hidden">
            <div className="flex items-center gap-2 border-b border-border bg-muted/30 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-primary/40" />
              <span className="h-3 w-3 rounded-full bg-primary/25" />
              <span className="h-3 w-3 rounded-full bg-primary/15" />
              <div className="ml-3 flex-1">
                <div className="mx-auto w-3/4 rounded-md bg-background/70 px-3 py-1 text-center text-[10px] text-muted-foreground">
                  deine-website.ch
                </div>
              </div>
            </div>

            <div className="p-5 sm:p-6">
              {/* Mini-Navigation */}
              <div className="flex items-center justify-between">
                <div className="h-3 w-20 rounded-full bg-linear-to-r from-primary to-light" />
                <div className="flex gap-2">
                  <div className="h-2.5 w-10 rounded-full bg-muted-foreground/25" />
                  <div className="h-2.5 w-10 rounded-full bg-muted-foreground/25" />
                  <div className="h-2.5 w-8 rounded-full bg-primary/40" />
                </div>
              </div>

              {/* Mini-Hero */}
              <div className="mt-5 rounded-xl border border-border bg-linear-to-br from-primary/12 via-muted/20 to-primary/10 p-5">
                <div className="h-3.5 w-4/5 rounded-full bg-foreground/25" />
                <div className="mt-2.5 h-3.5 w-3/5 rounded-full bg-foreground/15" />
                <div className="mt-4 h-2.5 w-full rounded-full bg-muted-foreground/20" />
                <div className="mt-2 h-2.5 w-2/3 rounded-full bg-muted-foreground/20" />
                <div className="mt-5 inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5">
                  <span className="text-[10px] font-semibold text-primary-foreground">
                    Jetzt anfragen
                  </span>
                  <MousePointerClick className="h-3 w-3 text-primary-foreground" />
                </div>
              </div>

              {/* Mini-Karten */}
              <div className="mt-4 grid grid-cols-3 gap-3">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="rounded-lg border border-border bg-muted/25 p-3"
                  >
                    <div className="h-6 w-6 rounded-md bg-primary/20" />
                    <div className="mt-2.5 h-2 w-full rounded-full bg-muted-foreground/20" />
                    <div className="mt-1.5 h-2 w-3/4 rounded-full bg-muted-foreground/15" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Schwebende Karte: neue Anfrage */}
          <div className="absolute -top-4 -right-3 sm:-right-5 rotate-3 rounded-xl border border-border bg-card/95 backdrop-blur-xl px-3 py-2.5 shadow-xl shadow-black/30">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/15 text-primary">
                <CheckCircle2 className="h-4 w-4" />
              </div>
              <div className="text-left">
                <p className="text-[11px] font-semibold leading-tight text-foreground">
                  Neue Anfrage
                </p>
                <p className="text-[10px] leading-tight text-muted-foreground">
                  über das Kontaktformular
                </p>
              </div>
            </div>
          </div>

          {/* Schwebende Karte: mobil optimiert */}
          <div className="absolute -bottom-5 -left-3 sm:-left-6 -rotate-3 rounded-xl border border-border bg-card/95 backdrop-blur-xl px-3 py-2.5 shadow-xl shadow-black/30">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/15 text-primary">
                <Smartphone className="h-4 w-4" />
              </div>
              <div className="text-left">
                <p className="text-[11px] font-semibold leading-tight text-foreground">
                  100 % mobil
                </p>
                <p className="text-[10px] leading-tight text-muted-foreground">
                  schnell & responsive
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-24 h-1 bg-primary/50 rounded-full animate-pulse" />
    </section>
  );
}
