// Cursor.jsx — magnetic custom cursor with dot + ring
import { useEffect, useRef } from 'react'

export default function Cursor() {
  const dotRef  = useRef(null)
  const ringRef = useRef(null)
  const pos = useRef({ x: 0, y: 0 })
  const ring = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const onMove = (e) => {
      pos.current = { x: e.clientX, y: e.clientY }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%,-50%)`
      }
    }

    // Smooth ring follow via rAF
    let rafId
    const animate = () => {
      ring.current.x += (pos.current.x - ring.current.x) * 0.12
      ring.current.y += (pos.current.y - ring.current.y) * 0.12
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ring.current.x}px, ${ring.current.y}px) translate(-50%,-50%)`
      }
      rafId = requestAnimationFrame(animate)
    }
    animate()

    // Hover detection
    const addHover = () => ringRef.current?.classList.add('hovering')
    const removeHover = () => ringRef.current?.classList.remove('hovering')
    document.querySelectorAll('a, button, [data-cursor]').forEach(el => {
      el.addEventListener('mouseenter', addHover)
      el.addEventListener('mouseleave', removeHover)
    })

    document.addEventListener('mousemove', onMove)
    return () => {
      document.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <>
      <div ref={dotRef}  className="cursor-dot"  style={{ position:'fixed', top:0, left:0, pointerEvents:'none', zIndex:9999 }} />
      <div ref={ringRef} className="cursor-ring" style={{ position:'fixed', top:0, left:0, pointerEvents:'none', zIndex:9998 }} />
    </>
  )
}
