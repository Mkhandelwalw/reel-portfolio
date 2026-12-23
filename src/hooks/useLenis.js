// useLenis.js — initialises Lenis smooth scroll and returns the instance
import { useEffect, useRef } from 'react'
import Lenis from '@studio-freight/lenis'

export default function useLenis() {
  const lenisRef = useRef(null)

  useEffect(() => {
    // Skip Lenis on ALL touch devices — native momentum scroll is faster
    // and the RAF loop fights the browser's own touch-scroll compositor.
    const isTouch = window.matchMedia('(hover: none) and (pointer: coarse)').matches
    if (isTouch) return

    let lenis
    let rafId

    try {
      lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      })
      lenisRef.current = lenis

      function raf(time) {
        if (lenis) {
          lenis.raf(time)
          rafId = requestAnimationFrame(raf)
        }
      }
      rafId = requestAnimationFrame(raf)
    } catch (err) {
      console.warn('Lenis initialization warning:', err)
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      if (lenis) lenis.destroy()
    }
  }, [])

  return lenisRef
}
