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
const query = (q) => window.matchMedia(q).matches

/** Phones and tablets: these get the lighter version of every effect */
export const IS_TOUCH = query('(hover: none) and (pointer: coarse)')

function detectTier() {
  const memory   = navigator.deviceMemory        // GB, Chrome only (undefined in Firefox/Safari)
  const cores    = navigator.hardwareConcurrency // logical CPU threads
  const isSmall  = query('(max-width: 480px)')
  const isMobile = query('(max-width: 768px)')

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
  if (IS_TOUCH && isSmall) score += 1

  // If no hardware API available, fall back to screen size heuristic
  if (memory === undefined && cores === undefined) {
    if (isSmall && IS_TOUCH) score = 3      // assume low
    else if (isMobile && IS_TOUCH) score = 2 // assume medium
  }

  // The full 3D hero follows a mouse, so touch devices never need it
  if (IS_TOUCH) score = Math.max(score, 2)

  return score >= 4 ? 'low' : score >= 2 ? 'medium' : 'high'
}

// Worked out once, before the first render, so the page never swaps version midway
const TIER = detectTier()

export default function useDeviceTier() {
  return TIER
}
