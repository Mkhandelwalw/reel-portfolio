// Intro.jsx — 350 video frames orbit as a clean 3D wall, flow into the name,
// then the camera glides through a letter into the site.
// Plays once per visit; add ?intro to replay it.
import { useEffect, useRef } from 'react'
import styles from './Intro.module.css'

const COUNT = 350
const RINGS = 7
const PER_RING = COUNT / RINGS
const SEEN_KEY = 'intro-seen'
const FONT = "800 100px 'Syne'"

// Timing in seconds
const LAND_FROM = 0.45
const LAND_SPREAD = 0.5
const LAND_TIME = 0.8
const BUILT = LAND_FROM + LAND_SPREAD + LAND_TIME
const EXIT_AT = BUILT + 0.4
const EXIT_TIME = 0.95
const SKIP_TIME = 0.35

const BLACK = '#050505'
const WHITE = '#f5f5f0'
const TAU = Math.PI * 2
const TILT = 0.2

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v))
const smooth = (v) => { const x = clamp(v); return x * x * x * (x * (x * 6 - 15) + 10) }
const easeOut = (v) => 1 - Math.pow(1 - clamp(v), 3)
const mix = (a, b, k) => a + (b - a) * k

export function shouldPlayIntro() {
  if (new URLSearchParams(window.location.search).has('intro')) return true
  if (window.location.hash) return false
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try { return !sessionStorage.getItem(SEEN_KEY) } catch { return true }
}

// ─── Soft, film-still style frames, drawn once and reused ───────────────────
// [shadow, light, where the light sits]
const STILLS = [
  ['#1c1d20', '#8d8f94', 0.25],
  ['#2a2724', '#d9d2c4', 0.7],
  ['#141517', '#5c5f66', 0.5],
  ['#5b5a55', '#f5f5f0', 0.35],
  ['#0f1f26', '#4f8796', 0.7],
  ['#1a1a1c', '#a9a59c', 0.8],
  ['#26161a', '#a8636f', 0.3],
  ['#5d6620', '#e8ff47', 0.6],
]

function makeStill([dark, light, at]) {
  const cv = document.createElement('canvas')
  cv.width = 160
  cv.height = 100
  const c = cv.getContext('2d')
  c.beginPath()
  if (c.roundRect) c.roundRect(1, 1, 158, 98, 9)
  else c.rect(1, 1, 158, 98)
  c.clip()
  c.fillStyle = dark
  c.fillRect(0, 0, 160, 100)
  const g = c.createRadialGradient(160 * at, 38, 0, 160 * at, 38, 140)
  g.addColorStop(0, light)
  g.addColorStop(1, 'rgba(0,0,0,0)')
  c.fillStyle = g
  c.fillRect(0, 0, 160, 100)
  const floor = c.createLinearGradient(0, 55, 0, 100)
  floor.addColorStop(0, 'rgba(5,5,5,0)')
  floor.addColorStop(1, 'rgba(5,5,5,0.5)')
  c.fillStyle = floor
  c.fillRect(0, 0, 160, 100)
  return cv
}

export default function Intro({ onReveal, onDone }) {
  const rootRef = useRef(null)
  const canvasRef = useRef(null)
  const countRef = useRef(null)
  const skipRef = useRef(() => {})
  const callbacks = useRef({})
  callbacks.current = { onReveal, onDone }

  useEffect(() => {
    const root = rootRef.current
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const mask = document.createElement('canvas')
    const mctx = mask.getContext('2d')
    const letters = document.createElement('canvas')
    const stills = STILLS.map(makeStill)

    let W, H, dpr, size, step, frames, focal, door
    let raf = 0
    let last = 0
    let time = 0
    let skippedAt = null
    let shown = -1
    let revealed = false
    let dead = false

    const setFont = (c, px) => {
      c.font = FONT.replace('100px', `${px}px`) + ', sans-serif'
      c.textAlign = 'center'
      c.textBaseline = 'alphabetic'
      if ('letterSpacing' in c) c.letterSpacing = `${-0.035 * px}px`
    }
    const eachLine = (draw) => {
      draw('Mayank', 0, -size * 0.14)
      draw('Khandelwal', 0, size * 0.86)
    }
    const centre = (c) => c.setTransform(dpr, 0, 0, dpr, (W / 2) * dpr, (H / 2) * dpr)

    const layout = () => {
      W = window.innerWidth
      H = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, W < 700 ? 2 : 1.5)
      for (const c of [canvas, mask, letters]) {
        c.width = Math.round(W * dpr)
        c.height = Math.round(H * dpr)
      }
      setFont(ctx, 100)
      const unit = ctx.measureText('Khandelwal').width / 100
      size = Math.min((W * (W < 700 ? 0.9 : 0.8)) / unit, H * 0.3)
      focal = Math.max(W, H) * 1.1

      // Both lines in one image, so the cut-out happens in a single pass
      const lc = letters.getContext('2d')
      centre(lc)
      setFont(lc, size)
      lc.fillStyle = WHITE
      eachLine((...a) => lc.fillText(...a))

      // Read the letter shapes
      const sw = Math.ceil(size * unit + 12)
      const sh = Math.ceil(size * 2.3)
      const s = document.createElement('canvas')
      s.width = sw
      s.height = sh
      const sc = s.getContext('2d', { willReadFrequently: true })
      sc.translate(sw / 2, sh / 2)
      setFont(sc, size)
      eachLine((...a) => sc.fillText(...a))
      const px = sc.getImageData(0, 0, sw, sh).data

      // The camera exits through the thickest part of a letter near the middle
      const dist = new Float32Array(sw * sh)
      const inside = (x, y) => px[(y * sw + x) * 4 + 3] > 200
      for (let y = 1; y < sh - 1; y++) {
        for (let x = 1; x < sw - 1; x++) {
          if (!inside(x, y)) continue
          const i = y * sw + x
          dist[i] = Math.min(dist[i - 1] + 1, dist[i - sw] + 1, dist[i - sw - 1] + 1.41, dist[i - sw + 1] + 1.41)
        }
      }
      door = { x: 0, y: 0, r: 1, score: -Infinity }
      for (let y = sh - 2; y > 0; y--) {
        for (let x = sw - 2; x > 0; x--) {
          const i = y * sw + x
          if (!dist[i]) continue
          dist[i] = Math.min(dist[i], dist[i + 1] + 1, dist[i + sw] + 1, dist[i + sw + 1] + 1.41, dist[i + sw - 1] + 1.41)
          const dx = x - sw / 2
          const dy = y - sh / 2
          const score = dist[i] / size - Math.abs(dx) / sw * 0.15
          if (score > door.score) door = { x: dx, y: dy, r: dist[i], score }
        }
      }

      // Find the cell size that fills the letters with at most 350 frames
      const cellsFor = (cw) => {
        const ch = cw * 0.625
        const map = new Map()
        for (let y = 0; y < sh; y++) {
          for (let x = 0; x < sw; x++) {
            if (px[(y * sw + x) * 4 + 3] < 40) continue
            const cx = Math.floor(x / cw)
            const cy = Math.floor(y / ch)
            map.set(cy * 1000 + cx, [(cx + 0.5) * cw - sw / 2, (cy + 0.5) * ch - sh / 2])
          }
        }
        return [...map.values()]
      }
      let lo = 2
      let hi = size
      for (let i = 0; i < 11; i++) {
        const mid = (lo + hi) / 2
        if (cellsFor(mid).length > COUNT) lo = mid
        else hi = mid
      }
      step = hi
      const cells = cellsFor(step)
      const targets = [...Array(COUNT)].map((_, i) => cells[i % cells.length]).sort((a, b) => a[0] - b[0])

      const portrait = H > W
      const radius = portrait ? W * 0.72 : Math.min(W * 0.44, H * 0.85)
      const wide = ((TAU * radius) / PER_RING) * 0.84
      const gap = Math.min(H * 0.125, wide * (portrait ? 1.7 : 0.95))
      const lift = radius * TILT * 0.55
      frames = [...Array(COUNT)].map((_, i) => {
        const ring = i % RINGS
        return {
          ring,
          angle: ((Math.floor(i / RINGS) + (ring % 2) * 0.5) / PER_RING) * TAU,
          dir: ring % 2 ? -1 : 1,
          radius, wide, lift,
          level: (ring - (RINGS - 1) / 2) * gap,
          still: stills[(i * 5 + ring * 3 + Math.floor(i / 11)) % 8],
        }
      })
      // Match left to left and right to right, so paths never tangle
      const xAt = (f) => Math.cos(f.angle + f.dir * 0.42) * f.radius
      frames.sort((a, b) => xAt(a) - xAt(b))
      frames.forEach((f, i) => {
        f.tx = targets[i][0]
        f.ty = targets[i][1]
        f.delay = clamp(f.tx / (size * unit) + 0.5) * LAND_SPREAD
      })
    }

    const progress = (f, t) => clamp((t - LAND_FROM - f.delay) / LAND_TIME)

    // Draws one frame as a real 3D panel, turning to face the camera as it lands
    const drawFrame = (c, f, t, k, alpha) => {
      const enter = easeOut((t - f.ring * 0.03) / 0.7)
      const a = f.angle + f.dir * (t * 0.42 + (1 - enter) * 0.7)
      const r = f.radius * (1.35 - 0.35 * enter)
      const ct = Math.cos(TILT)
      const st = Math.sin(TILT)
      const flat = 1 - k
      const y0 = f.level
      const z0 = Math.sin(a) * r
      const x = mix(Math.cos(a) * r, f.tx, k)
      const y = mix(y0 * ct - z0 * st - f.lift, f.ty, k)
      const z = (y0 * st + z0 * ct) * flat
      const side = Math.sin(a) < 0 ? 1 : -1
      const hw = mix(f.wide, step, k) / 2
      const hh = hw * 0.625
      const ux = mix(Math.abs(Math.sin(a)), 1, k) * hw
      const uz0 = side * Math.cos(a) * flat * hw
      const uy = -uz0 * st
      const uz = uz0 * ct
      const vy = mix(ct, 1, k) * hh
      const vz = st * flat * hh

      const at = (px, py, pz) => { const q = focal / (focal + pz); return [px * q, py * q] }
      const [cx, cy] = at(x, y, z)
      const [rx, ry] = at(x + ux, y + uy, z + uz)
      const [bx, by] = at(x, y + vy, z + vz)
      c.setTransform(
        (rx - cx) * dpr, (ry - cy) * dpr, (bx - cx) * dpr, (by - cy) * dpr,
        (W / 2 + cx) * dpr, (H / 2 + cy) * dpr,
      )
      const depth = mix(clamp(0.6 - (z / r) * 0.5, 0.12, 1), 1, k)
      c.globalAlpha = alpha * depth * enter
      c.drawImage(f.still, -1, -1, 2, 2)
      return z
    }

    const drawBuild = () => {
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.globalAlpha = 1
      ctx.fillStyle = BLACK
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      mctx.setTransform(1, 0, 0, 1, 0, 0)
      mctx.globalCompositeOperation = 'source-over'
      mctx.globalAlpha = 1
      mctx.clearRect(0, 0, mask.width, mask.height)

      let landed = 0
      let masked = false
      const flying = []
      for (const f of frames) {
        const raw = progress(f, time)
        if (raw < 1) {
          const a = f.angle + f.dir * time * 0.42
          flying.push([f, smooth(raw), Math.sin(a) * (1 - raw)])
          continue
        }
        landed++
        masked = true
        centre(mctx)
        const w = step + 0.8
        const h = step * 0.625 + 0.8
        const age = time - LAND_FROM - f.delay - LAND_TIME
        const white = smooth(age / 0.45)
        if (white < 1) {
          mctx.globalAlpha = 1
          mctx.drawImage(f.still, f.tx - w / 2, f.ty - h / 2, w, h)
        }
        mctx.globalAlpha = white
        mctx.fillStyle = WHITE
        mctx.fillRect(f.tx - w / 2, f.ty - h / 2, w, h)
      }

      flying.sort((a, b) => b[2] - a[2])
      for (const [f, k] of flying) {
        // Over the last stretch a frame melts into the letter it belongs to
        const melt = clamp((k - 0.86) / 0.13)
        if (melt < 1) drawFrame(ctx, f, time, k, 1 - melt)
        if (melt > 0) {
          masked = true
          drawFrame(mctx, f, time, k, melt)
        }
      }

      if (masked) {
        mctx.setTransform(1, 0, 0, 1, 0, 0)
        mctx.globalAlpha = 1
        mctx.globalCompositeOperation = 'destination-in'
        mctx.drawImage(letters, 0, 0)
        ctx.setTransform(1, 0, 0, 1, 0, 0)
        ctx.globalAlpha = 1
        ctx.drawImage(mask, 0, 0)
      }

      if (landed !== shown) {
        shown = landed
        countRef.current.textContent = String(landed).padStart(3, '0')
      }
    }

    // The letters turn to glass and the camera glides through one of them
    const drawExit = (p) => {
      const zoomTo = (Math.hypot(W, H) / 2 / door.r) * 1.25
      const travel = p * p * (1.9 - 0.9 * p)
      const zoom = Math.exp(Math.log(zoomTo) * travel)
      const steer = 1 - smooth(p / 0.85)
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.globalCompositeOperation = 'source-over'
      ctx.globalAlpha = 1
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = BLACK
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      const m = dpr * zoom
      ctx.setTransform(
        m, 0, 0, m,
        (W / 2 + door.x * steer) * dpr - door.x * m,
        (H / 2 + door.y * steer) * dpr - door.y * m,
      )
      setFont(ctx, size)
      // Outline first: the cut-out then removes any lines inside the letters
      ctx.globalAlpha = 0.55 * (1 - smooth((p - 0.7) / 0.3))
      ctx.strokeStyle = WHITE
      ctx.lineWidth = 3 / zoom
      ctx.lineJoin = 'round'
      eachLine((...a) => ctx.strokeText(...a))
      ctx.globalAlpha = 1
      ctx.globalCompositeOperation = 'destination-out'
      eachLine((...a) => ctx.fillText(...a))
      ctx.globalCompositeOperation = 'source-over'
      const solid = 1 - smooth((p - 0.12) / 0.5)
      if (solid > 0.002) {
        ctx.globalAlpha = solid
        ctx.fillStyle = WHITE
        eachLine((...a) => ctx.fillText(...a))
      }
    }

    const finish = () => {
      if (dead) return
      dead = true
      try { sessionStorage.setItem(SEEN_KEY, '1') } catch { /* private mode */ }
      callbacks.current.onDone()
    }

    const reveal = () => {
      if (revealed) return
      revealed = true
      root.dataset.leaving = ''
      callbacks.current.onReveal()
    }

    const tick = (now) => {
      if (dead) return
      // Capped so a slow start or hidden tab pauses the intro, not skips it
      time += last ? Math.min((now - last) / 1000, 0.1) : 0
      last = now
      let p = 0
      if (skippedAt !== null) {
        // Skipped before the name was ready: a plain, quick fade
        reveal()
        p = (time - skippedAt) / SKIP_TIME
        canvas.style.opacity = 1 - smooth(p)
        drawBuild()
      } else if (time < EXIT_AT) {
        drawBuild()
      } else {
        reveal()
        p = (time - EXIT_AT) / EXIT_TIME
        drawExit(clamp(p))
      }
      if (p >= 1) finish()
      else raf = requestAnimationFrame(tick)
    }

    skipRef.current = () => {
      if (revealed || skippedAt !== null) return
      if (time < BUILT) skippedAt = time
      else time = Math.max(time, EXIT_AT)
    }
    const onKey = (e) => {
      if (['Shift', 'Control', 'Alt', 'Meta'].includes(e.key) || e.ctrlKey || e.metaKey) return
      e.preventDefault()
      skipRef.current()
    }
    // Keeps the page behind still; scrolling also skips
    const onScroll = (e) => {
      e.preventDefault()
      e.stopPropagation()
      skipRef.current()
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', layout)
    root.addEventListener('wheel', onScroll, { passive: false })
    root.addEventListener('touchmove', onScroll, { passive: false })

    // Wait for the display font, but never hold the visitor up for long
    const font = document.fonts?.load(FONT).catch(() => {})
    Promise.race([font, new Promise((r) => setTimeout(r, 1500))]).then(() => {
      if (dead) return
      layout()
      raf = requestAnimationFrame(tick)
    })

    return () => {
      dead = true
      cancelAnimationFrame(raf)
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', layout)
      root.removeEventListener('wheel', onScroll)
      root.removeEventListener('touchmove', onScroll)
    }
  }, [])

  return (
    <div ref={rootRef} className={styles.intro} onClick={() => skipRef.current()}>
      <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
      <div className={styles.foot}>
        <span className={styles.count} aria-hidden="true">
          <b ref={countRef}>000</b> / {COUNT}
        </span>
        <button type="button" className={styles.skip}>Skip intro</button>
      </div>
    </div>
  )
}
