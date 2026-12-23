import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import DepthText from '../components/DepthText'
import CareerTimeline from '../components/CareerTimeline'
import styles from './Experience.module.css'

export default function Experience() {
  const headRef = useRef(null)
  const inView = useInView(headRef, { once: true, margin: '-10%' })

  return (
    <section id="experience" className={styles.section}>
      <span className={styles.sectionNum}>02</span>

      <div className={styles.inner}>
        <motion.div
          ref={headRef}
          className={styles.header}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
        >
          <p className={styles.eyebrow}>The Journey</p>
          <DepthText
            text="MY TIMELINE"
            layers={26}
            depth={2.2}
            faceColor="#ffffff"
            depthColor="#00d4ff"
            fontSize="clamp(2.8rem, 8vw, 5.8rem)"
            fontWeight={900}
          />
          <p className={styles.sub}>Press play, or drag the playhead.</p>
        </motion.div>

        <CareerTimeline />
      </div>
    </section>
  )
}
