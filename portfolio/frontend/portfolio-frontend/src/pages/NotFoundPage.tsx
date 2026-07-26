import { Link } from "react-router-dom"
import NavBar from "@/components/NavBar"
import Footer from "@/components/Footer"
import { Button } from "@/components/ui/button"

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <NavBar />
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-24 text-center">
        <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground mb-4">
          Fehler 404
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-linear-to-r from-primary to-light mb-4">
          Seite nicht gefunden
        </h1>
        <p className="text-muted-foreground max-w-md mb-10">
          Diese Adresse gibt es nicht oder wurde verschoben. Über den Link unten
          gelangst du zurück zur Startseite.
        </p>
        <Button asChild>
          <Link to="/">Zur Startseite</Link>
        </Button>
      </main>
      <Footer />
    </div>
  )
}
