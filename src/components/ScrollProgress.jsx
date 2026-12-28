// ScrollProgress.jsx — thin accent bar at top of viewport
import { useEffect, useRef } from 'react'

export default function ScrollProgress() {
  const barRef = useRef(null)

  useEffect(() => {
    const update = () => {
      const scrolled = window.scrollY
      const max = document.body.scrollHeight - window.innerHeight
      const pct = max > 0 ? scrolled / max : 0
      if (barRef.current) barRef.current.style.transform = `scaleX(${pct})`
    }
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <div
      ref={barRef}
      className="scroll-progress"
      style={{ position:'fixed', top:0, left:0, height:'2px', background:'var(--accent)', zIndex:9990, boxShadow:'0 0 12px var(--accent)', width:'100%', transform:'scaleX(0)' }}
    />
  )
}
