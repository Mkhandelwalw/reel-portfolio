// App.jsx — root component, wires all scenes together
import { useEffect } from 'react'
import useLenis from './hooks/useLenis'

// Chrome elements
import Cursor        from './components/Cursor'
import ScrollProgress from './components/ScrollProgress'
import SceneLabel    from './components/SceneLabel'
import NavDots       from './components/NavDots'
import Header        from './components/Header'

// Sections / scenes
import Hero       from './sections/Hero'
import Experience from './sections/Experience'
import Projects   from './sections/Projects'
import Stack      from './sections/Stack'
import Skills     from './sections/Skills'
import Contact    from './sections/Contact'

export default function App() {
  // Initialise Lenis smooth scroll
  useLenis()

  return (
    <>
      {/* ── Global chrome ─────────────────────────────── */}
      <div className="grain-overlay" aria-hidden />
      <Header />
      <Cursor />
      <ScrollProgress />
      <SceneLabel />
      <NavDots />

      {/* ── Scenes ────────────────────────────────────── */}
      <main>
        <Hero />
        <Experience />
        <Projects />
        <Stack />
        <Skills />
        <Contact />
      </main>
    </>
  )
}
