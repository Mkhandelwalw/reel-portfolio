import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import DepthText from '../components/DepthText'
import styles from './Skills.module.css'

const SKILLS = [
  { label: 'High-End Motion Graphics', num: '01', accent: 'var(--accent)' },
  { label: 'Short-Form Content Editing', num: '02', accent: 'var(--accent2)' },
  { label: 'AI-Assisted Video Editing', num: '03', accent: 'var(--accent3)' },
  { label: 'Motion Typography', num: '04', accent: '#bf5af2' },
  { label: 'Social Media Video Optimisation', num: '05', accent: '#ff9f0a' },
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
              transition={{ duration: 0.7, delay: 0.1 + i * 0.1, ease: [0.25, 1, 0.5, 1] }}
              whileHover="hovered"
            >
              {/* Number */}
              <span className={styles.rowNum}>{skill.num}</span>

              {/* Label */}
              <motion.span
                className={styles.rowLabel}
                variants={{
                  hovered: { x: 12, color: skill.accent, transition: { duration: 0.3 } }
                }}
              >
                {skill.label}
              </motion.span>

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
