import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import DepthText from '../components/DepthText'
import styles from './Skills.module.css'

const SKILLS = [
  { label: 'AI Filmmaking', note: 'Cinematic scenes made from a script and a prompt', accent: 'var(--accent)' },
  { label: 'Creative Direction', note: 'One clear look and story, from first idea to final cut', accent: 'var(--accent3)' },
  { label: 'Short-Form Storytelling', note: 'Hooks and pacing that keep people watching', accent: 'var(--accent2)' },
  { label: 'Motion Design', note: 'Graphics and type that move with the story', accent: '#bf7bff' },
  { label: 'Brand Campaigns', note: 'AI ads and brand deals that still feel like the creator', accent: '#ff9f0a' },
  { label: 'Script to Screen', note: 'Writing, planning, production and edit in one place', accent: 'var(--accent)' },
]

export default function Skills() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })

  return (
    <section id="skills" className={styles.section} ref={ref}>
      <span className={styles.sectionNum}>05</span>

      <div className={styles.inner}>
        {/* Left heading */}
        <motion.div
          className={styles.heading}
          initial={{ opacity: 0, x: -50 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.9 }}
        >
          <p className={styles.eyebrow}>Expertise</p>
          <div style={{ margin: '16px 0 24px' }}>
            <DepthText
              text="CORE SKILLS"
              layers={26}
              depth={2.2}
              faceColor="#ffffff"
              depthColor="#bf5af2"
              fontSize="clamp(2.5rem, 6.5vw, 5rem)"
              fontWeight={900}
            />
          </div>
          <p className={styles.sub}>
            The language of moving images, spoken fluently across every format.
          </p>
        </motion.div>

        {/* Skill rows */}
        <div className={styles.list}>
          {SKILLS.map((skill, i) => (
            <motion.div
              key={skill.label}
              className={styles.row}
              style={{ '--sk-color': skill.accent }}
              initial={{ opacity: 0, x: 80 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 + i * 0.09, ease: [0.25, 1, 0.5, 1] }}
              whileHover="hovered"
            >
              {/* Number */}
              <span className={styles.rowNum}>{String(i + 1).padStart(2, '0')}</span>

              {/* Label */}
              <motion.span
                className={styles.rowLabel}
                variants={{
                  hovered: { x: 12, color: skill.accent, transition: { duration: 0.3 } }
                }}
              >
                {skill.label}
              </motion.span>
              <span className={styles.rowNote}>{skill.note}</span>

              {/* Fill line */}
              <motion.div
                className={styles.rowLine}
                variants={{
                  hovered: { scaleX: 1, transition: { duration: 0.4 } }
                }}
                initial={{ scaleX: 0 }}
              />

              {/* Arrow */}
              <motion.span
                className={styles.rowArrow}
                variants={{
                  hovered: { x: 0, opacity: 1, color: skill.accent, transition: { duration: 0.3 } }
                }}
                initial={{ x: -10, opacity: 0 }}
              >
                →
              </motion.span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
