// Smooth scrolling on desktop. Touch devices and reduced-motion users keep native scroll.
import { useEffect } from 'react'
import Lenis from '@studio-freight/lenis'

let lenis = null

/** Scroll to a section id, or to a pixel offset. */
export function scrollToTarget(target, { immediate = false } = {}) {
  const el = typeof target === 'string' ? document.getElementById(target) : null
  if (typeof target === 'string' && !el) return
  if (lenis) {
    lenis.scrollTo(el ?? target, { immediate })
    return
  }
  const calm = immediate || window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const behavior = calm ? 'auto' : 'smooth'
  if (el) el.scrollIntoView({ behavior })
  else window.scrollTo({ top: target, behavior })
}

export default function useLenis() {
  useEffect(() => {
    if (window.matchMedia('(hover: none) and (pointer: coarse), (prefers-reduced-motion: reduce)').matches) return

    lenis = new Lenis({ duration: 1 })
    let rafId = requestAnimationFrame(function raf(time) {
      lenis?.raf(time)
      rafId = requestAnimationFrame(raf)
    })
    return () => {
      cancelAnimationFrame(rafId)
      lenis?.destroy()
      lenis = null
    }
  }, [])
}
