// NavDots.jsx — right-side vertical navigation dots
import { useEffect, useState } from 'react'

const SECTIONS = ['hero','experience','projects','stack','skills','contact']

export default function NavDots() {
  const [active, setActive] = useState('hero')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id) })
      },
      { threshold: 0.5 }
    )
    SECTIONS.forEach(id => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <nav className="nav-dots-container" style={{
      position:'fixed', right:28, top:'50%',
      transform:'translateY(-50%)',
      display:'flex', flexDirection:'column', gap:14,
      zIndex:900,
    }}>
      {SECTIONS.map(id => (
        <a
          key={id}
          href={`#${id}`}
          data-cursor
          onClick={e => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior:'smooth' }) }}
          style={{
            width: active === id ? 20 : 6,
            height: 6,
            borderRadius: 3,
            background: active === id ? 'var(--accent)' : 'rgba(255,255,255,0.2)',
            display:'block',
            transition: 'all 0.4s cubic-bezier(0.25,1,0.5,1)',
            boxShadow: active === id ? '0 0 8px var(--accent)' : 'none',
          }}
        />
      ))}
    </nav>
  )
}
