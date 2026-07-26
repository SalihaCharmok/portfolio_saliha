import type { ReactNode } from "react"
import NavBar from "@/components/NavBar"
import Footer from "@/components/Footer"

export default function LegalLayout({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <NavBar />
      <main className="flex-1 pt-28 pb-20 px-6">
        <article className="max-w-3xl mx-auto">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
            Schweiz
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-linear-to-r from-primary to-light mb-10">
            {title}
          </h1>
          <div className="space-y-8 text-sm sm:text-base leading-relaxed text-foreground [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-foreground [&_h2]:mt-10 [&_h2]:mb-3 [&_h2]:scroll-mt-28 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2 [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4 hover:[&_a]:opacity-90">
            {children}
          </div>
          <p className="mt-14 text-xs text-muted-foreground border-t border-border pt-6">
            Stand: April 2026 · Bei rechtlichen Fragen wende dich an eine
            Rechtsberatung in der Schweiz; diese Texte ersetzen keine
            individuelle Prüfung.
          </p>
        </article>
      </main>
      <Footer />
    </div>
  )
}
