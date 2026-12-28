// CareerTimeline.jsx — my career as a 3D editing timeline: a moving graphic on the screen, jobs as clips below it
import { useEffect, useRef, useState } from 'react'
import { IS_TOUCH } from '../hooks/useDeviceTier'
import CareerGraphic from './CareerGraphic'
import styles from './CareerTimeline.module.css'

// Positions are months counted from July 2025 (0 = July 2025, 7 = February 2026).
const FIRST = { year: 2025, month: 6 }
const today = new Date()
const NOW = Math.max(
  (today.getFullYear() - FIRST.year) * 12 + today.getMonth() - FIRST.month + today.getDate() / 31,
  15
)
const MANAGER_FROM = 12 // July 2026

// `id` also picks the 3D shape in CareerGraphic.jsx.
const ROLES = [
  {
    id: 'freelance', clip: 'Freelance', from: 0, to: 6, color: '#e8ff47',
    line: 'Raw footage in. Stories out.',
    title: 'Freelance video editor', period: 'July to December 2025',
    text: 'I turned raw footage into social content for real clients, and learned how story, pacing and motion keep people watching.',
  },
  {
    id: 'junior', clip: 'Junior', from: 7, to: MANAGER_FROM, color: '#00d4ff',
    line: 'Hired to edit. Hooked on AI.',
    title: 'Junior video editor, TheBrandsky', period: 'Joined February 2026',
    text: 'I joined to cut videos for foreign influencers. Soon I was writing scripts, creating shots with AI and handling pre and post-production too.',
  },
  {
    id: 'manager', clip: 'Manager', from: MANAGER_FROM, to: NOW, color: '#ff6d87',
    line: 'You bring the idea. I bring the video.',
    title: 'Creative manager, TheBrandsky', period: 'July 2026 to now',
    text: 'I manage videos for creators around the world, with 2 to 3 projects running at the same time. That means brand deals, creative deadlines and every step from the first idea to the final edit. I stay on each one until it is ready to post.',
  },
]

const SKILLS = [
  { name: 'Video editing', from: 0 },
  { name: 'AI video', from: 7 },
  { name: 'Scripting', from: 7 },
  { name: 'Managing', from: MANAGER_FROM },
]

// One waveform per skill, drawn once. Each bar is 3 wide with a gap of 2.
const WAVES = SKILLS.map((s, row) => {
  let d = ''
  for (let i = 0; i < 150; i++) {
    const h = 3 + 15 * Math.abs(Math.sin(i * 0.37 + row * 2) * Math.sin(i * 0.11 + row) + 0.3 * Math.sin(i * 1.9 + row))
    d += `M${i * 5} ${(20 - h) / 2}h3v${h}h-3z`
  }
  return d
})

const pct = (m) => `${(m / NOW) * 100}%`
const roleAt = (m) => (m >= MANAGER_FROM ? ROLES[2] : m >= 7 ? ROLES[1] : ROLES[0])
const monthName = (m) =>
  new Date(FIRST.year, FIRST.month + Math.min(Math.floor(m), Math.floor(NOW)), 1)
    .toLocaleDateString('en', { month: 'short', year: 'numeric' })
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function CareerTimeline() {
  const rootRef = useRef(null)
  const rafRef = useRef(0)
  const usedRef = useRef(false) // true once the visitor touches it, so the intro never takes over
  const [pos, setPos] = useState(NOW)
  const [playing, setPlaying] = useState(false)
  const [entered, setEntered] = useState(false)
  const [onScreen, setOnScreen] = useState(false)
  const role = roleAt(pos)

  const stop = () => {
    usedRef.current = true
    cancelAnimationFrame(rafRef.current)
    setPlaying(false)
  }

  const play = (from) => {
    cancelAnimationFrame(rafRef.current)
    setPlaying(true)
    let start
    let shown = 0
    const step = (t) => {
      start ??= t
      // Phones move the playhead about 12 times a second
      if (IS_TOUCH && t - shown < 80) {
        rafRef.current = requestAnimationFrame(step)
        return
      }
      shown = t
      const next = Math.min(from + ((t - start) / 11000) * NOW, NOW)
      setPos(next)
      if (next < NOW) rafRef.current = requestAnimationFrame(step)
      else setPlaying(false)
    }
    rafRef.current = requestAnimationFrame(step)
  }

  useEffect(() => {
    let introDone = false
    let timer
    const io = new IntersectionObserver(([entry]) => {
      setOnScreen(entry.isIntersecting)
      if (introDone || !entry.isIntersecting) return
      introDone = true
      setEntered(true)
      // Phones wait for a tap on play, so it never slows down scrolling past
      if (reducedMotion() || IS_TOUCH || usedRef.current) return
      setPos(0)
      timer = setTimeout(() => { if (!usedRef.current) play(0) }, 1300)
    }, { threshold: 0.25 })
    io.observe(rootRef.current)
    return () => {
      io.disconnect()
      clearTimeout(timer)
      cancelAnimationFrame(rafRef.current)
    }
  }, [])

  // The scene leans towards the mouse
  const onPointerMove = (e) => {
    if (e.pointerType !== 'mouse' || reducedMotion()) return
    const r = rootRef.current.getBoundingClientRect()
    rootRef.current.style.setProperty('--mx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3))
    rootRef.current.style.setProperty('--my', ((e.clientY - r.top) / r.height - 0.5).toFixed(3))
  }
  const onPointerLeave = () => {
    rootRef.current.style.setProperty('--mx', 0)
    rootRef.current.style.setProperty('--my', 0)
  }

  return (
    <div
      ref={rootRef}
      className={styles.scene}
      style={{ '--role': role.color, '--pos': pct(pos) }}
      data-entered={entered}
      data-playing={playing}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <div className={styles.stage}>
        <div className={styles.monitor}>
          <div className={styles.screen} aria-hidden="true">
            <CareerGraphic className={styles.graphic} shape={role.id} color={role.color} active={onScreen} />
            <i key={role.id} className={styles.cut} />
          </div>

          {/* Remounts for each role, which replays the text animation */}
          <article key={role.id} className={styles.copy}>
            <p className={styles.period}>{role.period}</p>
            <h3 className={styles.line} aria-label={role.line}>
              {role.line.split('. ').map((part, p, all) => (
                <span key={p} className={styles.row} aria-hidden="true">
                  {`${part}${p < all.length - 1 ? '.' : ''}`.split(' ').map((word, i) => (
                    <span key={i} className={styles.word} style={{ '--i': p * 4 + i }}>{word}</span>
                  ))}
                </span>
              ))}
            </h3>
            <p className={styles.job}>{role.title}</p>
            <p className={styles.text}>{role.text}</p>
          </article>
        </div>
      </div>

      <div className={styles.bar}>
        <button
          type="button"
          className={styles.play}
          onClick={() => {
            if (playing) return stop()
            usedRef.current = true
            play(pos >= NOW ? 0 : pos)
          }}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
            {playing ? <path d="M2 1h3.5v12H2zM8.5 1H12v12H8.5z" /> : <path d="M2 0.5v13L13 7z" />}
          </svg>
          {playing ? 'Pause' : 'Play my journey'}
        </button>
        <span className={styles.time}>{monthName(pos)}</span>
      </div>

      <div className={styles.floor}>
        <div className={styles.desk}>
          <div className={styles.ruler} aria-hidden="true">
            <span style={{ left: 0 }}>Jul 2025</span>
            <span style={{ left: pct(7) }}>Feb 2026</span>
            <span style={{ right: 0 }}>Now</span>
          </div>

          <div className={styles.roles} aria-hidden="true">
            {ROLES.map((r, i) => (
              <div
                key={r.id}
                className={styles.clip}
                data-on={r === role}
                style={{ left: pct(r.from), width: `calc(${pct(r.to - r.from)} - 4px)`, '--clip': r.color, '--i': i }}
              >
                <div className={styles.top}>
                  <span>{r.clip}</span>
                </div>
              </div>
            ))}
          </div>

          {SKILLS.map((s, i) => (
            <div key={s.name} className={styles.track} style={{ '--i': i }} aria-hidden="true">
              <div className={styles.skill} data-on={pos >= s.from} style={{ left: pct(s.from) }}>
                <span>{s.name}</span>
                <svg viewBox={`${s.from * 30} 0 ${750 - s.from * 30} 20`} preserveAspectRatio="none">
                  <path d={WAVES[i]} />
                </svg>
                <svg
                  className={styles.lit}
                  viewBox={`${s.from * 30} 0 ${750 - s.from * 30} 20`}
                  preserveAspectRatio="none"
                  style={{ clipPath: `inset(0 ${100 - Math.min(Math.max((pos - s.from) / (NOW - s.from), 0), 1) * 100}% 0 0)` }}
                >
                  <path d={WAVES[i]} />
                </svg>
              </div>
            </div>
          ))}

          <div className={styles.playhead} aria-hidden="true" />
          <input
            className={styles.scrub}
            type="range"
            min="0"
            max={NOW}
            step="any"
            value={pos}
            aria-label="Move through my work history"
            aria-valuetext={`${monthName(pos)}: ${role.title}`}
            onPointerDown={stop}
            onKeyDown={(e) => {
              const dir = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]
              if (!dir) return
              e.preventDefault()
              stop()
              setPos((p) => Math.min(Math.max(p + dir, 0), NOW))
            }}
            onChange={(e) => { stop(); setPos(Number(e.target.value)) }}
          />
        </div>
      </div>
    </div>
  )
}
