// Cursor.jsx — the dot is the real system cursor (see --cursor in index.css), so it has no lag.
// This component only draws the ring that follows it.
import { useEffect, useRef } from 'react'

const HOVER_TARGETS = 'a, button, [data-cursor]'
const FOLLOW_MS = 35 // lower = ring sticks closer to the dot

export default function Cursor() {
  const ringRef = useRef(null)

  useEffect(() => {
    const ring = ringRef.current
    const target = { x: 0, y: 0 }
    const pos = { x: 0, y: 0 }
    let rafId = 0
    let last = 0
    let seen = false

    const draw = () => {
      ring.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`
    }

    // Same feel at 60Hz and 144Hz, and stops running when the mouse is still
    const tick = (now) => {
      const k = 1 - Math.exp(-Math.min(now - last, 50) / FOLLOW_MS)
      last = now
      pos.x += (target.x - pos.x) * k
      pos.y += (target.y - pos.y) * k
      const done = Math.abs(target.x - pos.x) + Math.abs(target.y - pos.y) < 0.2
      if (done) Object.assign(pos, target)
      draw()
      rafId = done ? 0 : requestAnimationFrame(tick)
    }

    const onMove = (e) => {
      if (e.pointerType === 'touch') return
      target.x = e.clientX
      target.y = e.clientY
      if (!seen) {
        seen = true
        Object.assign(pos, target)
        ring.style.opacity = 1
      }
      if (!rafId) {
        last = performance.now()
        rafId = requestAnimationFrame(tick)
      }
    }
    const onOver = (e) => {
      ring.classList.toggle('hovering', Boolean(e.target.closest?.(HOVER_TARGETS)))
    }
    const onLeave = () => {
      seen = false
      ring.style.opacity = 0
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerover', onOver, { passive: true })
    document.documentElement.addEventListener('mouseleave', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      document.documentElement.removeEventListener('mouseleave', onLeave)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
}
