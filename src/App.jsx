// App.jsx — root component, wires all scenes together
import { useEffect, useState } from 'react'
import useLenis from './hooks/useLenis'
import { IS_TOUCH } from './hooks/useDeviceTier'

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

// Everything below the hero, in order
const SECTIONS = [Experience, Projects, Stack, Skills, Contact]

export default function App() {
  // Initialise Lenis smooth scroll
  useLenis()

  // 'playing' → 'opening' (site visible behind the last frames) → 'done'
  const [intro, setIntro] = useState(() => (shouldPlayIntro() ? 'playing' : 'done'))
  const covered = intro === 'playing'

  // On phones the sections below the hero load one by one after the intro.
  // A link straight to a section (#contact) needs them all right away.
  const [ready, setReady] = useState(() => (IS_TOUCH && !window.location.hash ? 0 : SECTIONS.length))
  useEffect(() => {
    if (ready >= SECTIONS.length || intro !== 'done') return
    const id = setTimeout(() => setReady(ready + 1), ready ? 60 : 700) // the hero appears first
    return () => clearTimeout(id)
  }, [ready, intro])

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
        {SECTIONS.slice(0, ready).map((Section, i) => <Section key={i} />)}
      </main>
      </div>
    </>
  )
}
