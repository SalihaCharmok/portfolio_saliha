import { useCallback, useEffect, useRef, useState } from "react";
import {
  LayoutTemplate,
  Database,
  Gauge,
  PanelTop,
  ShieldCheck,
  Sparkles,
  Target,
  Lightbulb,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Images,
  X,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Reveal from "@/components/Reveal";
import { cn } from "@/lib/utils";

/**
 * Auf `true` setzen, sobald du mehrere echte Projekte im Backend hast –
 * dann erscheint wieder das API-gestützte Karten-Grid.
 */
const USE_API_PROJECTS_GRID = false;

function projectImageSrc(image: string | null | undefined): string | null {
  const s = image?.trim();
  if (!s) return null;
  if (s.startsWith("http://") || s.startsWith("https://")) return s;
  return s.startsWith("/") ? s : `/${s}`;
}

type ProjectDto = {
  id: number | string;
  title: string;
  slug: string;
  description: string;
  image?: string | null;
  tech_stack?: string | null;
  live_url?: string | null;
};

type Shot = { src: string; alt: string; caption: string };

function ImgWithFallback({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [ok, setOk] = useState(true);
  if (!ok) {
    return (
      <div
        className={cn(
          "flex h-full min-h-[120px] flex-col items-center justify-center gap-2 bg-muted/50 text-foreground/45",
          className
        )}
      >
        <LayoutTemplate className="h-8 w-8 opacity-50" aria-hidden />
        <span className="px-3 text-center text-[11px] text-muted-foreground">
          Bild fehlt: lege <code className="rounded bg-muted px-1">{src}</code>{" "}
          in <code className="rounded bg-muted px-1">public/projects/</code> ab
        </span>
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setOk(false)}
      className={className}
    />
  );
}

function ScreenshotCard({
  shot,
  onOpen,
  className,
  aspectClass = "aspect-video",
}: {
  shot: Shot;
  onOpen: () => void;
  className?: string;
  aspectClass?: string;
}) {
  return (
    <Card
      className={cn(
        "group overflow-hidden rounded-2xl border border-border bg-card/50 p-2 shadow-lg shadow-black/20 backdrop-blur-xl ring-1 ring-border/80 transition-all hover:border-primary/25 hover:shadow-xl",
        className
      )}
    >
      <button
        type="button"
        onClick={onOpen}
        className="relative block w-full cursor-zoom-in overflow-hidden rounded-xl bg-muted/30 ring-1 ring-border text-left outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <div className={cn("relative w-full overflow-hidden", aspectClass)}>
          <ImgWithFallback
            src={shot.src}
            alt={shot.alt}
            className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          />
        </div>
        <span className="sr-only">Vergrößern: {shot.caption}</span>
      </button>
      <p className="px-2 py-2.5 text-center text-xs text-muted-foreground">
        {shot.caption}
      </p>
    </Card>
  );
}

function Carousel({
  shots,
  index,
  onClose,
  onIndex,
}: {
  shots: Shot[];
  index: number | null;
  onClose: () => void;
  onIndex: (i: number) => void;
}) {
  const isOpen = index !== null;
  const touchStartX = useRef<number | null>(null);

  const go = useCallback(
    (dir: -1 | 1) => {
      if (index === null) return;
      onIndex((index + dir + shots.length) % shots.length);
    },
    [index, shots.length, onIndex]
  );

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [isOpen, onClose, go]);

  if (index === null) return null;
  const shot = shots[index];

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-black/90 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal
      aria-label="Projekt-Screenshots"
      onClick={onClose}
    >
      <div className="flex w-full max-w-5xl items-center justify-between">
        <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-xs tabular-nums text-white/80">
          {index + 1} / {shots.length}
        </span>
        <button
          type="button"
          onClick={onClose}
          className="rounded-xl border border-white/20 bg-white/5 p-2 text-white transition hover:bg-white/15"
          aria-label="Schließen"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div
        className="relative flex w-full max-w-5xl flex-1 items-center justify-center"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          const start = touchStartX.current;
          touchStartX.current = null;
          if (start == null) return;
          const dx = e.changedTouches[0].clientX - start;
          if (dx > 56) go(-1);
          if (dx < -56) go(1);
        }}
      >
        <button
          type="button"
          onClick={() => go(-1)}
          className="absolute left-0 z-10 -translate-x-1 rounded-full border border-white/20 bg-black/40 p-2.5 text-white transition hover:bg-white/15 sm:-translate-x-4"
          aria-label="Vorheriges Bild"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <figure className="flex max-h-[78vh] flex-col items-center">
          <div className="overflow-hidden rounded-xl ring-1 ring-white/10">
            <ImgWithFallback
              key={shot.src}
              src={shot.src}
              alt={shot.alt}
              className="max-h-[70vh] w-auto max-w-full object-contain"
            />
          </div>
          <figcaption className="mt-3 text-center text-sm text-white/80">
            {shot.caption}
          </figcaption>
        </figure>

        <button
          type="button"
          onClick={() => go(1)}
          className="absolute right-0 z-10 translate-x-1 rounded-full border border-white/20 bg-black/40 p-2.5 text-white transition hover:bg-white/15 sm:translate-x-4"
          aria-label="Nächstes Bild"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <div
        className="flex flex-wrap items-center justify-center gap-2"
        onClick={(e) => e.stopPropagation()}
      >
        {shots.map((s, i) => (
          <button
            key={s.src}
            type="button"
            onClick={() => onIndex(i)}
            className={cn(
              "h-2 rounded-full transition-all duration-300",
              i === index
                ? "w-8 bg-primary"
                : "w-2 bg-white/30 hover:bg-white/50"
            )}
            aria-label={`Bild ${i + 1}`}
            aria-current={i === index}
          />
        ))}
      </div>
    </div>
  );
}

/** Abschlussprojekt KS Transport — Vorstellung oben, darunter Screenshot-Grid */
function KsTransportShowcase() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  const tags = [
    "Laravel",
    "React",
    "MySQL",
    "Tailwind CSS",
    "REST API",
    "CMS",
  ] as const;

  const shots: Shot[] = [
    {
      src: "/projects/ks_landing.png",
      alt: "KS Transport — öffentliche Website",
      caption: "Öffentliche Website & Auftritt",
    },
    {
      src: "/projects/customer_dashboard.png",
      alt: "KS Transport — Kundenportal Dashboard",
      caption: "Kundenportal — Dashboard",
    },
    {
      src: "/projects/customer_booking.png",
      alt: "KS Transport — Transport buchen",
      caption: "Kundenportal — Transport buchen",
    },
    {
      src: "/projects/customer_invoice.png",
      alt: "KS Transport — Rechnungen & QR-Zahlung",
      caption: "Kundenportal — Rechnungen",
    },
  ];

  const caseStudy = [
    {
      icon: Target,
      label: "Ausgangslage",
      title: "Alles an einem Ort",
      text: "Website für neue Kunden plus ein Bereich, um Buchungen und Daten zu verwalten.",
    },
    {
      icon: Lightbulb,
      label: "Lösung",
      title: "Website + Verwaltung",
      text: "Öffentliche Seite und geschütztes Portal – Inhalte selbst pflegbar.",
    },
    {
      icon: CheckCircle2,
      label: "Ergebnis",
      title: "Komplett umgesetzt",
      text: "Ein funktionierendes System vom Entwurf bis zur fertigen Anwendung.",
    },
  ] as const;

  const highlights = [
    {
      icon: PanelTop,
      title: "Inhalte selbst pflegen",
      text: "Texte ändern – ganz ohne Programmierkenntnisse.",
    },
    {
      icon: ShieldCheck,
      title: "Geschützte Bereiche",
      text: "Getrennte Zugänge für Kundinnen und Team.",
    },
    {
      icon: Gauge,
      title: "Schnell & reaktiv",
      text: "Flüssige Bedienung, schnelle Reaktionen.",
    },
    {
      icon: Database,
      title: "Sauber & erweiterbar",
      text: "Struktur, die mitwächst.",
    },
  ] as const;

  return (
    <div className="relative">
      <p className="mb-12 text-center text-sm text-muted-foreground max-w-xl mx-auto">
        Mein Abschlussprojekt zeigt meine Arbeitsweise an einem echten Beispiel.
        Tipp auf ein Bild, um durch alle Ansichten zu blättern.
      </p>

      <div className="relative">
        <div
          className="pointer-events-none absolute -inset-3 sm:-inset-5 rounded-[2.5rem] bg-primary/10 blur-3xl"
          aria-hidden
        />
        <div className="relative flex flex-col gap-16 lg:gap-20 rounded-3xl border border-border bg-card/40 backdrop-blur-xl p-6 sm:p-10 lg:p-12 ring-1 ring-primary/10 shadow-2xl shadow-black/40">
        <Reveal className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-primary">
                Abschlussprojekt
              </span>
              <span className="text-[11px] uppercase tracking-wider text-muted-foreground">
                Case Study
              </span>
            </div>
            <h3 className="mt-5 text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-linear-to-r from-primary to-light">
              KS Transport
            </h3>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Komplette Web-Anwendung für einen Transportbetrieb – Website,
              Kundenportal und Verwaltung. Design und Technik komplett von mir.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2">
              {tags.map((t) => (
                <span
                  key={t}
                  className="text-[12px] font-medium text-muted-foreground"
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-8">
              <Button asChild>
                <a href="/#contact">
                  <Sparkles className="mr-2 h-4 w-4" aria-hidden />
                  Mehr zum Projekt erfahren
                </a>
              </Button>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <ScreenshotCard
              shot={shots[0]}
              onOpen={() => setLightbox(0)}
              aspectClass="aspect-video"
            />
            <div className="grid grid-cols-3 gap-3">
              {shots.slice(1).map((s, i) => (
                <button
                  key={s.src}
                  type="button"
                  onClick={() => setLightbox(i + 1)}
                  className="group relative overflow-hidden rounded-xl border border-border bg-muted/30 ring-1 ring-border/80 transition-all hover:border-primary/30 hover:ring-primary/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <div className="aspect-video w-full overflow-hidden">
                    <ImgWithFallback
                      src={s.src}
                      alt={s.alt}
                      className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>
                  <span className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/45 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                  <span className="pointer-events-none absolute bottom-1.5 left-1/2 -translate-x-1/2 rounded-full bg-black/50 px-2 py-0.5 text-[9px] font-medium text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                    Ansehen
                  </span>
                </button>
              ))}
            </div>
            <p className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
              <Images className="h-3.5 w-3.5" aria-hidden />
              {shots.length} Ansichten – antippen zum Durchblättern
            </p>
          </div>
        </Reveal>

        <Reveal stagger className="grid gap-x-12 gap-y-8 md:grid-cols-3">
          {caseStudy.map(({ icon: Icon, label, title, text }) => (
            <div key={label} className="border-t border-border/60 pt-5">
              <div className="flex items-center gap-2 text-primary">
                <Icon className="h-4 w-4" aria-hidden />
                <span className="text-[11px] font-semibold uppercase tracking-wider">
                  {label}
                </span>
              </div>
              <p className="mt-3 font-semibold text-foreground">{title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {text}
              </p>
            </div>
          ))}
        </Reveal>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
            Was die Anwendung kann
          </p>
          <Reveal stagger className="mt-6 grid gap-x-12 gap-y-6 sm:grid-cols-2">
            {highlights.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex items-center gap-4 group">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-primary/20 to-primary/5 text-primary ring-1 ring-primary/15 transition-transform group-hover:scale-105 group-hover:-translate-y-0.5">
                  <Icon className="h-5 w-5" aria-hidden />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {title}
                  </p>
                  <p className="text-sm text-muted-foreground">{text}</p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
        </div>
      </div>

      <Carousel
        shots={shots}
        index={lightbox}
        onIndex={setLightbox}
        onClose={() => setLightbox(null)}
      />
    </div>
  );
}

/** Frühere API-Liste — wieder einschalten mit `USE_API_PROJECTS_GRID` */
function ProjectsApiGrid() {
  const [projects, setProjects] = useState<ProjectDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch("/api/public/projects");
        if (!res.ok) throw new Error(`API-Fehler (HTTP ${res.status})`);

        const data = (await res.json()) as ProjectDto[];
        if (!cancelled) setProjects(data);
      } catch (e: unknown) {
        if (!cancelled) setError(e instanceof Error ? e.message : "Unbekannter Fehler");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <>
      {loading ? (
        <div className="grid gap-10 sm:gap-12 lg:gap-x-12 lg:gap-y-16 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, idx) => (
            <Card
              key={idx}
              className="overflow-hidden rounded-2xl border border-border bg-card/60 backdrop-blur-xl p-4 sm:p-5 min-h-[240px] animate-pulse shadow-lg shadow-black/25"
            >
              <div className="aspect-16/10 rounded-xl bg-muted/50 ring-1 ring-border" />
              <div className="mt-5 space-y-3">
                <div className="h-6 bg-muted/60 rounded-lg w-3/4" />
                <div className="h-4 bg-muted/60 rounded-lg w-full" />
                <div className="h-4 bg-muted/60 rounded-lg w-5/6" />
              </div>
            </Card>
          ))}
        </div>
      ) : null}

      {error ? (
        <div className="max-w-3xl mx-auto text-center text-destructive font-medium px-4">
          {error}
        </div>
      ) : null}

      {!loading && !error && projects.length === 0 ? (
        <p className="text-center text-foreground/80 max-w-xl mx-auto px-4">
          Noch keine Projekte hinterlegt. Sobald im Backend Einträge mit Bild-URL
          existieren, erscheinen sie hier.
        </p>
      ) : null}

      {!loading && !error && projects.length > 0 ? (
        <div className="grid gap-10 sm:gap-12 lg:gap-x-14 lg:gap-y-20 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => {
            const src = projectImageSrc(project.image);
            const techParts =
              project.tech_stack
                ?.split(",")
                .map((t) => t.trim())
                .filter(Boolean) ?? [];
            const staggerMiddle = index % 3 === 1;

            return (
              <div
                key={project.id}
                className={cn(
                  "group relative",
                  staggerMiddle && "lg:translate-y-10 lg:transition-transform lg:duration-500"
                )}
              >
                <div
                  className="pointer-events-none absolute -inset-0.5 rounded-[1.35rem] bg-linear-to-br from-primary/20 via-transparent to-primary/10 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100"
                  aria-hidden
                />
                <Card className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card/70 backdrop-blur-xl p-4 sm:p-5 shadow-xl shadow-black/40 transition-all duration-300 hover:border-primary/35 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-1">
                  <div className="relative aspect-16/10 w-full overflow-hidden rounded-xl bg-muted/40 ring-1 ring-border">
                    {src ? (
                      <img
                        src={src}
                        alt={project.title}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    ) : (
                      <div className="flex h-full min-h-[140px] flex-col items-center justify-center gap-2 text-foreground/50">
                        <LayoutTemplate
                          className="h-10 w-10 opacity-60"
                          aria-hidden
                        />
                        <span className="text-xs">Screenshot folgt</span>
                      </div>
                    )}
                    <div className="absolute left-3 top-3 rounded-lg border border-border bg-background/85 px-2 py-1 font-mono text-[11px] font-semibold tabular-nums text-primary backdrop-blur-md">
                      {String(index + 1).padStart(2, "0")}
                    </div>
                  </div>

                  <div className="mt-5 flex flex-1 flex-col justify-between gap-6">
                    <div className="space-y-3">
                      <h3 className="border-l-2 border-primary/45 pl-3 text-lg sm:text-xl font-semibold leading-snug text-transparent bg-clip-text bg-linear-to-r from-primary to-light">
                        {project.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed pl-0.5">
                        {project.description}
                      </p>
                    </div>

                    <div className="flex flex-col gap-4 border-t border-border pt-5">
                      {techParts.length > 0 ? (
                        <div className="flex flex-wrap gap-2">
                          {techParts.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-lg border border-border bg-muted/40 px-2.5 py-1 text-[11px] font-medium text-muted-foreground"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <p className="text-xs text-foreground/50">Technologien —</p>
                      )}

                      {project.live_url ? (
                        <Button asChild className="w-full sm:w-auto">
                          <a
                            href={project.live_url}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Website ansehen
                          </a>
                        </Button>
                      ) : (
                        <Button disabled variant="secondary" className="w-full sm:w-auto">
                          Projektbericht auf Anfrage
                        </Button>
                      )}
                    </div>
                  </div>
                </Card>
              </div>
            );
          })}
        </div>
      ) : null}
    </>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative py-28 sm:py-32 px-5 sm:px-10 lg:px-16 xl:px-24 bg-linear-to-b from-background/10 to-background/20 overflow-hidden"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-1/3 h-px max-w-3xl mx-auto bg-linear-to-r from-transparent via-primary/25 to-transparent"
        aria-hidden
      />
      <div className="relative max-w-6xl xl:max-w-7xl mx-auto">
        <Reveal>
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4 text-transparent bg-clip-text bg-linear-to-r from-primary to-light">
            Ein Einblick in meine Arbeit
          </h2>
          <p className="text-center text-muted-foreground text-sm sm:text-base max-w-2xl mx-auto mb-10 sm:mb-12">
            {USE_API_PROJECTS_GRID
              ? "Ausgewählte Arbeiten – von der ersten Idee bis zur fertigen Umsetzung."
              : "Mein Abschlussprojekt zeigt, wie ich Design und Technik zusammenbringe."}
          </p>
        </Reveal>

        {USE_API_PROJECTS_GRID ? <ProjectsApiGrid /> : <KsTransportShowcase />}
      </div>
    </section>
  );
}
