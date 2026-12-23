import { motion, useInView } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import DepthText from '../components/DepthText'
import styles from './Stack.module.css'

// To add a tool: put a one-colour logo with a clear background in public/logos and add a line here.
// `color` is the light it gives off when active.
const TOOLS = [
  { name: 'Higgsfield', logo: 'mono-higgsfield.svg', color: '#d1fe17' },
  { name: 'Arcads', logo: 'mono-arcads.webp', color: '#8fa5ff' },
  { name: 'Dreamina AI', logo: 'mono-dreamina.webp', color: '#2fe0ff' },
  { name: 'OpenArt', logo: 'mono-openart.webp', color: '#ffb020' },
  { name: 'Kling AI', logo: 'mono-kling.webp', color: '#7ff0a8' },
  { name: 'Morphic', logo: 'mono-morphic.webp', color: '#c79bff' },
  { name: 'InVideo AI', logo: 'mono-invideo.webp', color: '#ff7d94' },
  { name: 'Seedance', logo: 'mono-seedance.webp', color: '#35d6e0' },
  { name: 'Google Flow', logo: 'mono-flow.webp', color: '#7db8ff' },
  { name: 'ChatGPT', logo: 'mono-chatgpt.webp', color: '#4fd1a5' },
  { name: 'CapCut AI', logo: 'mono-capcut.webp', color: '#ffffff' },
  { name: 'Premiere Pro', logo: 'mono-premiere.svg', color: '#9999ff' },
]

export default function Stack() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-15%' })
  const gridRef = useRef(null)
  const onScreen = useInView(gridRef)
  const [active, setActive] = useState(-1)
  const [mouse, setMouse] = useState(false)

  // With no mouse on the grid, a light travels through the tools on its own
  useEffect(() => {
    if (!onScreen || mouse || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setActive((i) => (i + 1) % TOOLS.length), 1100)
    return () => clearInterval(id)
  }, [onScreen, mouse])

  // ...and the glow follows it from cell to cell
  useEffect(() => {
    const cell = gridRef.current.children[active]
    if (mouse || !cell) return
    gridRef.current.style.setProperty('--x', `${cell.offsetLeft + cell.offsetWidth / 2}px`)
    gridRef.current.style.setProperty('--y', `${cell.offsetTop + cell.offsetHeight / 2}px`)
  }, [active, mouse])

  // The mouse takes over the light and tilts the whole grid
  const onPointerMove = (e) => {
    if (e.pointerType !== 'mouse') return
    const box = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - box.left
    const y = e.clientY - box.top
    const grid = gridRef.current.style
    grid.setProperty('--x', `${x}px`)
    grid.setProperty('--y', `${y}px`)
    grid.setProperty('--rx', (x / box.width - 0.5).toFixed(3))
    grid.setProperty('--ry', (y / box.height - 0.5).toFixed(3))
    setMouse(true)
  }
  const onPointerLeave = () => {
    gridRef.current.style.setProperty('--rx', 0)
    gridRef.current.style.setProperty('--ry', 0)
    setMouse(false)
  }

  return (
    <section id="stack" className={styles.section} ref={ref}>
      <span className={styles.sectionNum}>04</span>

      <div className={styles.inner}>
        <motion.div
          className={styles.heading}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
        >
          <p className={styles.eyebrow}>Toolkit</p>
          <DepthText
            text="THE TOOLS"
            layers={26}
            depth={2.2}
            faceColor="#ffffff"
            depthColor="#00d4ff"
            fontSize="clamp(2.8rem, 8vw, 5.8rem)"
            fontWeight={900}
          />
        </motion.div>

        <div className={styles.space} onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}>
          <ul ref={gridRef} className={styles.tools} data-mouse={mouse} style={{ '--glow': TOOLS[active]?.color }}>
            {TOOLS.map((tool, i) => (
              <li
                key={tool.name}
                className={styles.cell}
                data-on={i === active}
                style={{ '--tool-color': tool.color }}
                onPointerEnter={() => setActive(i)}
              >
                <motion.div
                  className={styles.enter}
                  initial={{ opacity: 0, rotateX: -90, y: 30 }}
                  animate={inView ? { opacity: 1, rotateX: 0, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.15 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className={styles.tool}>
                    <span className={styles.logo} style={{ '--logo': `url("/logos/${tool.logo}")` }} aria-hidden="true" />
                    {tool.name}
                  </div>
                </motion.div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
