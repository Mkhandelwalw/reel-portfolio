// App.jsx — root component, wires all scenes together
import { useState } from 'react'
import useLenis from './hooks/useLenis'

// Chrome elements
import Backdrop      from './components/Backdrop'
import Cursor        from './components/Cursor'
import ScrollProgress from './components/ScrollProgress'

import Intro, { shouldPlayIntro } from './components/Intro'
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

  // 'playing' → 'opening' (site visible behind the last frames) → 'done'
  const [intro, setIntro] = useState(() => (shouldPlayIntro() ? 'playing' : 'done'))
  const covered = intro === 'playing'

  return (
    <>
      {intro !== 'done' && (
        <Intro onReveal={() => setIntro('opening')} onDone={() => setIntro('done')} />
      )}

      <div style={covered ? { visibility: 'hidden' } : undefined}>
      {/* ── Global chrome ─────────────────────────────── */}
      <Backdrop />
      <div className="grain-overlay" aria-hidden />
      <Header />
      <Cursor />
      <ScrollProgress />


      {/* ── Scenes ────────────────────────────────────── */}
      <main>
        {/* New key so the hero's entrance plays as the intro opens */}
        <Hero key={covered ? 'covered' : 'live'} />
        <Experience />
        <Projects />
        <Stack />
        <Skills />
        <Contact />
      </main>
      </div>
    </>
  )
}
