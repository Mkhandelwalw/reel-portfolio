import { motion, useInView } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import DepthText from '../components/DepthText'
import styles from './Stack.module.css'

// To add a tool: put a one-colour logo with a clear background in public/logos and add a line here.
// `color` is the light the key gives off when pressed.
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

// The order keys press in when nobody is touching the keyboard
const TYPING = [0, 5, 10, 3, 8, 1, 6, 11, 4, 9, 2, 7]

export default function Stack() {
  const ref = useRef(null)
  const stageRef = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-15%' })
  const onScreen = useInView(stageRef, { margin: '-20%' })
  const [pressed, setPressed] = useState(-1)
  const [held, setHeld] = useState(false) // true while the visitor is on the keyboard

  useEffect(() => {
    if (!onScreen || held || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let n = 0
    const id = setInterval(() => setPressed(TYPING[n++ % TYPING.length]), 700)
    return () => clearInterval(id)
  }, [onScreen, held])

  // The keyboard leans towards the mouse
  const onPointerMove = (e) => {
    if (e.pointerType !== 'mouse') return
    const box = stageRef.current.getBoundingClientRect()
    stageRef.current.style.setProperty('--mx', ((e.clientX - box.left) / box.width - 0.5).toFixed(3))
    stageRef.current.style.setProperty('--my', ((e.clientY - box.top) / box.height - 0.5).toFixed(3))
  }
  const onPointerLeave = () => {
    stageRef.current.style.setProperty('--mx', 0)
    stageRef.current.style.setProperty('--my', 0)
    setHeld(false)
  }

  return (
    <section id="stack" className={styles.section} ref={ref}>
      <span className={styles.sectionNum}>04</span>

      <div className={styles.inner}>
        <motion.div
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

        <div
          ref={stageRef}
          className={styles.stage}
          data-in={inView}
          style={{ '--glow': TOOLS[pressed]?.color ?? '#00d4ff' }}
          onPointerMove={onPointerMove}
          onPointerLeave={onPointerLeave}
        >
          <ul className={styles.board}>
            {TOOLS.map((tool, i) => (
              <li
                key={tool.name}
                className={styles.key}
                data-on={i === pressed}
                style={{ '--tool-color': tool.color, '--i': i }}
                onPointerEnter={() => { setHeld(true); setPressed(i) }}
              >
                <div className={styles.cap}>
                  <span className={styles.logo} style={{ '--logo': `url("/logos/${tool.logo}")` }} aria-hidden="true" />
                  {tool.name}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
