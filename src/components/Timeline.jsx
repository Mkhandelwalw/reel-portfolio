// Desktop navigation drawn as an editing timeline. Each clip is a section, sized by
// its real height; the playhead follows the scroll and the track can be scrubbed.
import { useEffect, useRef, useState } from 'react'
import { SECTIONS } from '../sections'
import { scrollToTarget } from '../hooks/useLenis'
import styles from './Timeline.module.css'

const FPS = 24
const PAGE_SECONDS = 60
const pad = (n) => String(n).padStart(2, '0')

const maxScroll = () => document.documentElement.scrollHeight - window.innerHeight

export default function Timeline() {
  const trackRef = useRef(null)
  const headRef  = useRef(null)
  const codeRef  = useRef(null)
  const drag     = useRef(null)
  const [sizes, setSizes]   = useState(() => SECTIONS.map(() => 1))
  const [active, setActive] = useState(0)

  useEffect(() => {
    const els = SECTIONS.map(({ id }) => document.getElementById(id))
    let heights = []

    const update = () => {
      const max = maxScroll()
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      headRef.current.style.left = `${p * 100}%`

      const frames = Math.round(p * PAGE_SECONDS * FPS)
      const secs = Math.floor(frames / FPS)
      codeRef.current.textContent = `00:${pad(Math.floor(secs / 60))}:${pad(secs % 60)}:${pad(frames % FPS)}`

      let edge = p * heights.reduce((a, b) => a + b, 0)
      let index = 0
      while (index < heights.length - 1 && edge >= heights[index]) edge -= heights[index++]
      setActive(index)
    }
    const measure = () => {
      heights = els.map((el) => el?.offsetHeight || 1)
      setSizes(heights)
      update()
    }

    const ro = new ResizeObserver(measure)
    els.forEach((el) => el && ro.observe(el))
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    measure()
    return () => {
      ro.disconnect()
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  const onPointerDown = (e) => {
    if (e.button === 0) drag.current = { x: e.clientX, moved: false }
  }
  const onPointerMove = (e) => {
    const d = drag.current
    if (!d) return
    if (!d.moved && Math.abs(e.clientX - d.x) > 4) {
      d.moved = true
      trackRef.current.setPointerCapture(e.pointerId)
    }
    if (!d.moved) return
    const rect = trackRef.current.getBoundingClientRect()
    const p = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width))
    scrollToTarget(p * maxScroll(), { immediate: true })
  }
  const endDrag = () => {
    const moved = drag.current?.moved
    drag.current = null
    if (moved) {
      // Swallow the click that follows a scrub
      const stop = (e) => { e.preventDefault(); e.stopPropagation() }
      window.addEventListener('click', stop, { capture: true, once: true })
      setTimeout(() => window.removeEventListener('click', stop, { capture: true }), 0)
    }
  }

  return (
    <nav className={styles.bar} aria-label="Sections">
      <span className={styles.code} ref={codeRef} aria-hidden="true">00:00:00:00</span>
      <div
        className={styles.track}
        ref={trackRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        {SECTIONS.map((s, i) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            draggable={false}
            className={styles.clip}
            style={{ flexGrow: sizes[i] }}
            aria-current={active === i ? 'location' : undefined}
            onClick={(e) => { e.preventDefault(); scrollToTarget(s.id) }}
          >
            {s.label}
          </a>
        ))}
        <span className={styles.head} ref={headRef} aria-hidden="true" />
      </div>
    </nav>
  )
}
