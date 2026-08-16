/**
 * useDeviceTier — detects hardware capability and returns a performance tier.
 *
 * Tiers:
 *  'low'    → budget Android (Realme C/Narzo, Moto E, Redmi A series)
 *             ≤2 GB RAM, ≤4 CPU cores, or very small screen on touch device
 *  'medium' → mid-range Android (Realme 8/9, Moto G, Redmi Note)
 *             ~3–4 GB RAM, 6 cores
 *  'high'   → flagship / desktop
 *
 * Detection signals:
 *  • navigator.deviceMemory  — available in Chrome/Edge (all Realme/Moto browsers)
 *  • navigator.hardwareConcurrency — CPU thread count
 *  • (hover: none) and (pointer: coarse) — any touch-primary device
 *  • max-width: 480px — true phone screen size
 */
import { useEffect, useState } from 'react'

export default function useDeviceTier() {
  const [tier, setTier] = useState('high')

  useEffect(() => {
    const memory   = navigator.deviceMemory        // GB, Chrome only (undefined in Firefox/Safari)
    const cores    = navigator.hardwareConcurrency // logical CPU threads
    const isTouch  = window.matchMedia('(hover: none) and (pointer: coarse)').matches
    const isSmall  = window.matchMedia('(max-width: 480px)').matches
    const isMobile = window.matchMedia('(max-width: 768px)').matches

    let score = 0

    // RAM signals — biggest indicator of budget Android
    if (memory !== undefined) {
      if (memory <= 2)      score += 3   // Realme C21, Moto E, budget tier
      else if (memory <= 4) score += 1   // Realme 8, Moto G Power, mid-range
    }

    // CPU signals
    if (cores !== undefined) {
      if (cores <= 4)      score += 2   // Quad-core = budget
      else if (cores <= 6) score += 1   // Hexa-core = mid-range
    }

    // Touch + small screen = almost certainly a budget phone if combined with low memory
    if (isTouch && isSmall) score += 1

    // If no hardware API available, fall back to screen size heuristic
    if (memory === undefined && cores === undefined) {
      if (isSmall && isTouch) score = 3      // assume low
      else if (isMobile && isTouch) score = 2 // assume medium
    }

    if (score >= 4)      setTier('low')
    else if (score >= 2) setTier('medium')
    else                 setTier('high')
  }, [])

  return tier
}
