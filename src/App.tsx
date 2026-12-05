import { Nav } from './components/Nav.tsx'
import { Hero } from './components/Hero.tsx'
import { Projects } from './components/Projects.tsx'
import { About } from './components/About.tsx'
import { Contact } from './components/Contact.tsx'
import { Footer } from './components/Footer.tsx'
import { useReveal } from './hooks/useReveal.ts'

export default function App() {
  useReveal()

  return (
    <>
      <a className="skip-link" href="#projetos">
        Pular para os projetos
      </a>
      <Nav />
      <main>
        <Hero />
        <Projects />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
