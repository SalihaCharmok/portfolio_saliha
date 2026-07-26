import NavBar from "@/components/NavBar"
import Hero from "@/components/Hero"
import Projects from "@/components/Projects"
import Services from "@/components/Services"
import Trust from "@/components/Trust"
import Contact from "@/components/Contact"
import Footer from "@/components/Footer"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <NavBar />
      <main className="flex-1">
        <Hero />
        <Services />
        <Trust />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
