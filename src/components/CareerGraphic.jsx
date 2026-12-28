// CareerGraphic.jsx — a cloud of blank video frames in 3D that rebuilds itself for each role:
//   freelance: messy frames fly in and settle into a neat strip
//   junior:    a living sphere, for AI
//   manager:   a play button with everything orbiting around it
//   tunnel:    frames fly past you on every side (used behind Let's Create)
import { useEffect, useRef } from 'react'
import { IS_TOUCH } from '../hooks/useDeviceTier'

const COUNT = 120
const CORE = 28 // frames that build the play button
const TAU = Math.PI * 2

// Same "random" numbers on every visit
const rand = (i, k) => {
  const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453
  return x - Math.floor(x)
}

// Points filling a triangle, row by row
const TRIANGLE = []
for (let col = 0; col < 7; col++) for (let r = 0; r < 7 - col; r++) TRIANGLE.push([col, r - (6 - col) / 2])

// Each shape returns [x, y, z, yaw, pitch, roll, scale, alpha, fill]
const SHAPES = {
  freelance(i, t) {
    const row = i % 5
    const u = (((Math.floor(i / 5) / (COUNT / 5) - t * 0.045) % 1) + 1) % 1
    const x = -1.2 + u * 2.6
    const mess = Math.min(Math.max((x + 0.15) / 0.9, 0), 1) ** 1.4
    return [
      x + (rand(i, 1) - 0.5) * 0.5 * mess,
      (row - 2) * 0.25 + (rand(i, 2) - 0.5) * 1.9 * mess,
      (rand(i, 3) - 0.5) * 2 * mess,
      (rand(i, 4) - 0.5) * 6 * mess + t * mess * 0.4,
      (rand(i, 5) - 0.5) * 6 * mess,
      (rand(i, 6) - 0.5) * 4 * mess,
      0.92,
      Math.min(u * 6, (1 - u) * 6, 1),
      row === 2 ? 0.9 : 0.16,
    ]
  },
  junior(i, t) {
    const y = 1 - (2 * (i + 0.5)) / COUNT
    const ring = Math.sqrt(1 - y * y)
    const a = i * 2.39996 + t * 0.35
    const wave = Math.sin(y * 5 + t * 1.7) * Math.sin(a * 2 + t)
    const r = 0.86 + wave * 0.13
    return [Math.sin(a) * ring * r, y * r, Math.cos(a) * ring * r, a, -Math.asin(y), 0, 0.72 + wave * 0.35, 1, 0.12 + Math.max(wave, 0) * 0.9]
  },
  tunnel(i, t) {
    const u = (((rand(i, 7) + t * 0.055) % 1) + 1) % 1
    const a = i * 2.39996 + t * 0.05
    const r = 1 + rand(i, 1) * 0.75
    return [
      Math.cos(a) * r * 1.55, Math.sin(a) * r * 0.95, -2.6 + u * 4.4,
      -Math.cos(a) * 0.75 + Math.sin(t * 0.5 + i) * 0.2, Math.sin(a) * 0.5, Math.sin(t * 0.35 + i * 2) * 0.3,
      1.7, Math.min(u * 4, (1 - u) * 5, 1), i % 4 === 0 ? 0.55 : 0.12,
    ]
  },
  manager(i, t) {
    if (i < CORE) {
      const [c, r] = TRIANGLE[i]
      const beat = 1 + Math.sin(t * 2.2) * 0.03
      return [(c * 0.115 - 0.26) * beat, r * 0.125 * beat, 0, 0, 0, 0, 0.62, 1, 0.95]
    }
    const lane = i % 3
    const n = Math.floor((i - CORE) / 3) / ((COUNT - CORE) / 3)
    const a = n * TAU + t * [0.5, -0.36, 0.26][lane]
    const r = [0.68, 0.86, 1.04][lane]
    const tilt = [1.15, 1.35, 0.95][lane]
    const lean = [0.35, -0.45, 0.05][lane]
    const px = Math.cos(a) * r
    const py = Math.sin(a) * r * Math.cos(tilt)
    return [
      px * Math.cos(lean) - py * Math.sin(lean),
      px * Math.sin(lean) + py * Math.cos(lean),
      Math.sin(a) * r * Math.sin(tilt),
      Math.sin(a) * 0.6, 0, lean, 0.62, 1, i % 4 === 0 ? 0.8 : 0.14,
    ]
  },
}

const hexToRgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))

export default function CareerGraphic({ shape, color, palette, center, active, className }) {
  const canvasRef = useRef(null)
  const live = useRef({ shape, color, changed: 0 })

  useEffect(() => {
    live.current = { shape, color, changed: performance.now() }
  }, [shape, color])

  useEffect(() => {
    if (!active) return
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const cur = Array.from({ length: COUNT }, (_, i) => SHAPES[live.current.shape](i, 0))
    const rgb = hexToRgb(live.current.color)
    const tints = palette?.map((c) => hexToRgb(c).join(','))
    let w = 0
    let h = 0
    let rafId = 0
    let last = performance.now()
    let lean = 0
    let lift = 0
    let aimX = 0
    let aimY = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, IS_TOUCH ? 1.25 : 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = (now) => {
      // Phones draw about 30 times a second, which leaves room for scrolling
      if (IS_TOUCH && !still && now - last < 30) {
        rafId = requestAnimationFrame(draw)
        return
      }
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      const t = still ? 4 : now / 1000
      const { shape: name, color: hex, changed } = live.current
      const settled = now - changed > 2500
      const goal = hexToRgb(hex)
      for (let c = 0; c < 3; c++) rgb[c] += (goal[c] - rgb[c]) * (still ? 1 : 1 - Math.exp(-dt * 5))
      lean += (aimX - lean) * (1 - Math.exp(-dt * 5))
      lift += (aimY - lift) * (1 - Math.exp(-dt * 5))

      const narrow = w < 700
      const cx = w * (center ? 0.5 : narrow ? 0.5 : 0.77)
      const cy = h * (center ? (narrow ? 0.2 : 0.4) : narrow ? 0.2 : w < 1000 ? 0.36 : 0.47)
      const size = center ? Math.max(w * 0.27, 190) : narrow ? Math.min(w * 0.36, h * 0.18) : Math.min(w * 0.21, h * 0.37)
      const cosY = Math.cos(lean)
      const sinY = Math.sin(lean)
      const cosX = Math.cos(lift)
      const sinX = Math.sin(lift)
      const col = rgb.map(Math.round).join(',')

      const quads = cur.map((p, i) => {
        const to = SHAPES[name](i, t)
        // Frames leaving one end of the strip restart at the other without flying back across
        const jump = (settled && name === 'freelance' && Math.abs(to[0] - p[0]) > 1.2) || (name === 'tunnel' && to[2] < p[2] - 1)
        const k = still || jump ? 1 : 1 - Math.exp(-dt * (2.4 + rand(i, 9) * 4))
        for (let n = 0; n < 9; n++) p[n] += (to[n] - p[n]) * k

        const [x, y, z, yaw, pitch, roll, s] = p
        const hw = 0.1 * s
        const hh = 0.058 * s
        const pts = [[-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh]].map(([a, b]) => {
          const rx = a * Math.cos(roll) - b * Math.sin(roll)
          const ry = a * Math.sin(roll) + b * Math.cos(roll)
          const py = ry * Math.cos(pitch)
          const pz = ry * Math.sin(pitch)
          const X = x + rx * Math.cos(yaw) + pz * Math.sin(yaw)
          const Y = y + py
          const Z = z - rx * Math.sin(yaw) + pz * Math.cos(yaw)
          const X2 = X * cosY + Z * sinY
          const Z2 = Z * cosY - X * sinY
          const Y2 = Y * cosX - Z2 * sinX
          const f = 3.2 / (3.2 - (Z2 * cosX + Y * sinX))
          return [cx + X2 * size * f, cy + Y2 * size * f]
        })
        return { i, pts, z: z * cosY - x * sinY, a: p[7], fill: p[8] }
      }).sort((a, b) => a.z - b.z)

      ctx.clearRect(0, 0, w, h)
      ctx.lineWidth = 1.4
      ctx.lineJoin = 'round'
      quads.forEach(({ i, pts, z, a, fill }) => {
        const tint = tints ? tints[i % tints.length] : col
        const near = Math.min(Math.max(0.62 + z * 0.4, 0.16), 1) * Math.min(Math.max(a, 0), 1)
        ctx.beginPath()
        pts.forEach(([x, y], n) => (n ? ctx.lineTo(x, y) : ctx.moveTo(x, y)))
        ctx.closePath()
        ctx.fillStyle = `rgba(${tint},${(near * Math.min(Math.max(fill, 0), 1)).toFixed(3)})`
        ctx.strokeStyle = `rgba(${tint},${(near * 0.9).toFixed(3)})`
        ctx.fill()
        ctx.stroke()
      })
      if (!still) rafId = requestAnimationFrame(draw)
    }

    const onMove = (e) => {
      if (e.pointerType !== 'mouse') return
      const r = canvas.getBoundingClientRect()
      aimX = Math.min(Math.max((e.clientX - r.left) / r.width - 0.5, -0.6), 0.6) * 1.1
      aimY = Math.min(Math.max((e.clientY - r.top) / r.height - 0.5, -0.6), 0.6) * -0.6
    }

    resize()
    const ro = new ResizeObserver(() => { resize(); if (still) draw(performance.now()) })
    ro.observe(canvas)
    if (!still) window.addEventListener('pointermove', onMove, { passive: true })
    rafId = requestAnimationFrame(draw)
    return () => {
      ro.disconnect()
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(rafId)
    }
  }, [active, still(shape)])

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />
}

// With reduced motion there is no loop, so redraw once per role. Otherwise never restart.
function still(shape) {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches ? shape : ''
}
