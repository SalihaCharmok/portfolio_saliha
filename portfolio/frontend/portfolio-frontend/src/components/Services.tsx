import { Button } from "@/components/ui/button"
import Reveal from "@/components/Reveal"
import type { ReactNode } from "react"
import {
  PencilRuler,
  LayoutDashboard,
  Smartphone,
  Wrench,
  Code2,
  Gauge,
} from "lucide-react"

type Service = {
  title: string
  description: string
  icon: ReactNode
}

export default function Services() {
  const designServices: Service[] = [
    {
      title: "Neue Website",
      description: "Moderner Auftritt mit allem, was deine Kunden suchen.",
      icon: <PencilRuler className="w-5 h-5" />,
    },
    {
      title: "Redesign",
      description: "Veraltete Seite? Ich bringe sie auf modernen Stand.",
      icon: <LayoutDashboard className="w-5 h-5" />,
    },
    {
      title: "Mobil perfekt",
      description: "Sieht auf Handy, Tablet und Desktop top aus.",
      icon: <Smartphone className="w-5 h-5" />,
    },
  ]

  const devServices: Service[] = [
    {
      title: "Kontakt in 1 Klick",
      description: "Formular, Anruf-Button und Karte zu deinem Standort.",
      icon: <Code2 className="w-5 h-5" />,
    },
    {
      title: "Passende Funktionen",
      description: "Genau das, was dein Betrieb wirklich braucht.",
      icon: <Wrench className="w-5 h-5" />,
    },
    {
      title: "Schnell & auffindbar",
      description: "Flott geladen, sauber gebaut, bei Google sichtbar.",
      icon: <Gauge className="w-5 h-5" />,
    },
  ]

  return (
    <section id="services" className="py-24 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-linear-to-r from-primary to-light">
              Was ich für dich umsetze
            </h2>
            <p className="mt-3 text-muted-foreground max-w-xl">
              Design und Technik aus einer Hand – für einen Auftritt, der Anfragen
              bringt.
            </p>
          </div>
          <Button asChild variant="secondary">
            <a href="/#contact">Kostenloses Erstgespräch</a>
          </Button>
        </Reveal>

        <div className="grid gap-x-16 gap-y-12 lg:grid-cols-2">
          <div>
            <h3 className="mb-6 text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              Auftritt & Gestaltung
            </h3>
            <Reveal stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
              {designServices.map((s) => (
                <div key={s.title} className="flex items-center gap-4 group">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-primary/20 to-primary/5 text-primary ring-1 ring-primary/15 transition-transform group-hover:scale-105 group-hover:-translate-y-0.5">
                    {s.icon}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{s.title}</p>
                    <p className="text-sm text-muted-foreground">
                      {s.description}
                    </p>
                  </div>
                </div>
              ))}
            </Reveal>
          </div>

          <div>
            <h3 className="mb-6 text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              Funktion & Technik
            </h3>
            <Reveal stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
              {devServices.map((s) => (
                <div key={s.title} className="flex items-center gap-4 group">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-primary/20 to-primary/5 text-primary ring-1 ring-primary/15 transition-transform group-hover:scale-105 group-hover:-translate-y-0.5">
                    {s.icon}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{s.title}</p>
                    <p className="text-sm text-muted-foreground">
                      {s.description}
                    </p>
                  </div>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

