import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Contact from './sections/Contact'

export default function App() {
  return (
    <div className="relative min-h-screen">

      {/* ── Fixed background layers ── */}
      {/* Damask pattern */}
      <div
        className="fixed inset-0 z-0 pointer-events-none damask-pattern"
        style={{
          background: `
            radial-gradient(ellipse 80% 60% at 10% 20%, rgba(107,31,42,0.18) 0%, transparent 60%),
            radial-gradient(ellipse 60% 80% at 90% 80%, rgba(26,39,68,0.22) 0%, transparent 60%),
            #0D0D15
          `,
        }}
      />
      {/* Scanlines */}
      <div className="fixed inset-0 z-0 pointer-events-none scanlines" />

      {/* ── Navigation ── */}
      <Navbar />

      {/* ── Main content ── */}
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>

      {/* ── Footer ── */}
      <Footer />
    </div>
  )
}
