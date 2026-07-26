import { Button } from "@/components/ui/button";
import Reveal from "@/components/Reveal";
import type { ReactNode } from "react";
import {
  HeartHandshake,
  MessageCircle,
  Wallet,
  MapPin,
  ShieldCheck,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

type Reason = {
  title: string;
  description: string;
  icon: ReactNode;
};

type Step = {
  number: string;
  title: string;
  description: string;
};

export default function Trust() {
  const reasons: Reason[] = [
    {
      title: "Persönlich & direkt",
      description: "Du sprichst immer mit mir – keine Hotline.",
      icon: <MessageCircle className="w-5 h-5" />,
    },
    {
      title: "Faire Preise",
      description: "Klares Angebot, keine versteckten Kosten.",
      icon: <Wallet className="w-5 h-5" />,
    },
    {
      title: "Volle Aufmerksamkeit",
      description: "Wenige Projekte – volle Sorgfalt für deins.",
      icon: <HeartHandshake className="w-5 h-5" />,
    },
    {
      title: "Moderne Technik",
      description: "React & Laravel, sauber umgesetzt.",
      icon: <ShieldCheck className="w-5 h-5" />,
    },
    {
      title: "Aus der Region",
      description: "Ich kenne kleine Schweizer Betriebe.",
      icon: <MapPin className="w-5 h-5" />,
    },
    {
      title: "Ehrlich & verlässlich",
      description: "Ich verspreche nur, was ich halten kann.",
      icon: <Sparkles className="w-5 h-5" />,
    },
  ];

  const steps: Step[] = [
    {
      number: "01",
      title: "Erstgespräch",
      description: "Wir klären unverbindlich, was du brauchst.",
    },
    {
      number: "02",
      title: "Konzept & Angebot",
      description: "Klarer Plan mit Festpreis und Zeitplan.",
    },
    {
      number: "03",
      title: "Design & Umsetzung",
      description: "Ich gestalte und baue – du gibst Feedback.",
    },
    {
      number: "04",
      title: "Launch & Übergabe",
      description: "Online gehen – ich bleibe für dich erreichbar.",
    },
  ];

  return (
    <section
      id="trust"
      className="relative py-24 px-6 bg-linear-to-b from-background to-background/40 overflow-hidden"
    >
      <div
        className="pointer-events-none absolute -top-24 right-[-120px] h-72 w-72 rounded-full bg-primary/10 blur-3xl"
        aria-hidden
      />
      <div className="relative max-w-7xl mx-auto">
        <Reveal className="max-w-2xl">
          <span className="inline-block rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-primary">
            Warum mit mir
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-linear-to-r from-primary to-light">
            Ehrlich, persönlich und auf Augenhöhe
          </h2>
          <p className="mt-3 text-muted-foreground">
            Persönliche Betreuung, faire Preise und volle Aufmerksamkeit – ohne
            Agentur-Aufschlag.
          </p>
        </Reveal>

        <Reveal
          stagger
          className="mt-14 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3"
        >
          {reasons.map((r) => (
            <div key={r.title} className="flex items-center gap-4 group">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-primary/20 to-primary/5 text-primary ring-1 ring-primary/15 transition-transform group-hover:scale-105 group-hover:-translate-y-0.5">
                {r.icon}
              </div>
              <div>
                <p className="font-semibold text-foreground">{r.title}</p>
                <p className="text-sm text-muted-foreground">{r.description}</p>
              </div>
            </div>
          ))}
        </Reveal>

        <div className="mt-24">
          <Reveal className="text-center max-w-2xl mx-auto">
            <h3 className="text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-linear-to-r from-primary to-light">
              So läuft die Zusammenarbeit
            </h3>
            <p className="mt-3 text-muted-foreground">
              Klar und ohne Überraschungen – Schritt für Schritt zu deiner Seite.
            </p>
          </Reveal>

          <Reveal
            stagger
            className="relative mt-14 grid gap-12 sm:grid-cols-2 lg:grid-cols-4"
          >
            <div
              className="timeline-line hidden lg:block absolute left-[12%] right-[12%] top-7 h-0.5 rounded-full"
              aria-hidden
            />
            {steps.map((s) => (
              <div
                key={s.number}
                className="group relative flex flex-col items-center text-center lg:items-start lg:text-left"
              >
                <span className="relative grid h-14 w-14 place-items-center rounded-2xl bg-linear-to-br from-primary to-light font-mono text-lg font-bold tabular-nums text-primary-foreground shadow-lg shadow-primary/20 ring-4 ring-background transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-3">
                  {s.number}
                  <span
                    className="pointer-events-none absolute inset-0 rounded-2xl bg-primary/30 blur-lg opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    aria-hidden
                  />
                </span>
                <p className="mt-5 font-semibold text-foreground">{s.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {s.description}
                </p>
              </div>
            ))}
          </Reveal>

          <div className="mt-14 flex justify-center">
            <Button asChild>
              <a href="/#contact">
                Unverbindlich anfragen
                <ArrowUpRight className="ml-2 w-4 h-4" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
