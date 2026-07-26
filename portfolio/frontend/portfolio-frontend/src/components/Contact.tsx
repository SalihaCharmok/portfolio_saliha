import React, { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Reveal from "@/components/Reveal";

type ContactPayload = {
  name: string;
  email: string;
  subject?: string;
  message: string;
};

export default function Contact() {
  const [payload, setPayload] = useState<ContactPayload>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState<{
    kind: "success" | "error";
    message: string;
  } | null>(null);
  const [toastVisible, setToastVisible] = useState(false);
  const [highlight, setHighlight] = useState(false);

  useEffect(() => {
    if (!toast) {
      setToastVisible(false);
      setHighlight(false);
      return;
    }

    // Entry animation (next frame)
    setToastVisible(false);
    const raf = window.requestAnimationFrame(() => setToastVisible(true));

    if (toast.kind === "success") {
      setHighlight(true);
    } else {
      setHighlight(false);
    }

    const dismissAt = window.setTimeout(() => {
      setToastVisible(false);
      // Small delay so the exit animation can play.
      window.setTimeout(() => setToast(null), 220);
      if (toast.kind === "success") {
        window.setTimeout(() => setHighlight(false), 900);
      }
    }, 4500);

    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(dismissAt);
    };
  }, [toast]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();

    setSubmitting(true);
    setToast(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as unknown;
        throw new Error(
          typeof data === "object" && data && "message" in data
            ? // eslint-disable-next-line @typescript-eslint/no-explicit-any
              (data as any).message
            : `HTTP ${res.status}`
        );
      }

      const data = (await res.json()) as { message?: string; email_sent?: boolean };
      setToast({
        kind: "success",
        message: data.message ?? "Danke! Ich melde mich bald zurück.",
      });

      setPayload({ name: "", email: "", subject: "", message: "" });
    } catch (err: unknown) {
      setToast({
        kind: "error",
        message: err instanceof Error ? err.message : "Fehler beim Senden.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="contact" className="py-24 px-6 bg-background relative">
      {toast ? (
        <div
          className={[
            "fixed left-1/2 top-6 z-60 -translate-x-1/2 px-4 transition-all duration-300 ease-out",
            toastVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2",
          ].join(" ")}
        >
          <div
            className={[
              "rounded-xl border px-4 py-3 shadow-sm backdrop-blur-xl",
              toast.kind === "success"
                ? "bg-primary text-primary-foreground border-primary/20"
                : "bg-destructive text-white border-destructive/30",
            ].join(" ")}
          >
            <p className="text-sm font-medium">{toast.message}</p>
          </div>
        </div>
      ) : null}

      <div className="max-w-3xl mx-auto">
        <Reveal className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-linear-to-r from-primary to-light">
            Lass uns über deine Website sprechen
          </h2>
          <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
            Schreib mir kurz, was du brauchst – ich melde mich in der Regel
            innerhalb von 24 Stunden. Das Erstgespräch ist kostenlos und völlig
            unverbindlich.
          </p>
        </Reveal>

        <Reveal
          stagger
          className="mb-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground"
        >
          <span className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-primary" aria-hidden />
            Kostenlos & unverbindlich
          </span>
          <span className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-primary" aria-hidden />
            Antwort innert 24 Std.
          </span>
          <span className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-primary" aria-hidden />
            Persönlich auf Deutsch
          </span>
        </Reveal>

        <Card
          className={[
            "bg-card/80 backdrop-blur-xl border border-border p-6 sm:p-8 transition-[box-shadow,border-color] duration-300",
            highlight ? "border-primary/40 shadow-[0_0_0_4px_rgba(85,13,14,0.18)]" : "",
          ].join(" ")}
        >
          <form onSubmit={onSubmit} className="grid gap-4">
            <div className="grid gap-2">
              <label className="text-sm font-medium" htmlFor="name">
                Name
              </label>
              <Input
                id="name"
                value={payload.name}
                onChange={(e) => setPayload((p) => ({ ...p, name: e.target.value }))}
                placeholder="Vor- und Nachname"
                required
              />
            </div>

            <div className="grid gap-2">
              <label className="text-sm font-medium" htmlFor="email">
                E-Mail
              </label>
              <Input
                id="email"
                type="email"
                value={payload.email}
                onChange={(e) =>
                  setPayload((p) => ({ ...p, email: e.target.value }))
                }
                placeholder="name@firma.ch"
                required
              />
            </div>

            <div className="grid gap-2">
              <label className="text-sm font-medium" htmlFor="subject">
                Thema (freiwillig)
              </label>
              <Input
                id="subject"
                value={payload.subject ?? ""}
                onChange={(e) =>
                  setPayload((p) => ({ ...p, subject: e.target.value }))
                }
                placeholder="z.B. Website für kleines Unternehmen"
              />
            </div>

            <div className="grid gap-2">
              <label className="text-sm font-medium" htmlFor="message">
                Nachricht
              </label>
              <textarea
                id="message"
                value={payload.message}
                onChange={(e) =>
                  setPayload((p) => ({ ...p, message: e.target.value }))
                }
                required
                rows={5}
                className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
                placeholder="Erzähl mir kurz, was du brauchst (Ziel, Stil, Budget, Zeitrahmen)."
              />
            </div>

            <Button type="submit" disabled={submitting} className="mt-2">
              {submitting ? "Wird gesendet …" : "Kostenloses Erstgespräch anfragen"}
            </Button>
            <p className="text-center text-xs text-muted-foreground">
              Oder direkt per E-Mail:{" "}
              <a
                href="mailto:charmok.saliha@hotmail.com"
                className="underline decoration-primary/45 underline-offset-4 hover:text-primary"
              >
                charmok.saliha@hotmail.com
              </a>
            </p>
          </form>
        </Card>
      </div>
    </section>
  );
}

