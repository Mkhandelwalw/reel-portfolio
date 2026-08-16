// SceneLabel.jsx — fixed top-left label that updates per section
import { useEffect, useState } from 'react'

const SCENES = [
  { id: 'hero',       label: 'SCENE 01 — INTRO' },
  { id: 'experience', label: 'SCENE 02 — EXPERIENCE' },
  { id: 'projects',   label: 'SCENE 03 — PROJECTS' },
  { id: 'stack',      label: 'SCENE 04 — TOOLS' },
  { id: 'skills',     label: 'SCENE 05 — SKILLS' },
  { id: 'contact',    label: 'SCENE 06 — CONTACT' },
]

export default function SceneLabel() {
  const [current, setCurrent] = useState(SCENES[0].label)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const scene = SCENES.find(s => s.id === entry.target.id)
            if (scene) setCurrent(scene.label)
          }
        })
      },
      { threshold: 0.4 }
    )
    SCENES.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <div className="scene-label" style={{
      position:'fixed', top:28, left:32,
      fontFamily:'var(--font-display)',
      fontSize:'10px',
      letterSpacing:'4px',
      color:'var(--white-dim)',
      zIndex:900,
    }}>
      {current}
    </div>
  )
}
