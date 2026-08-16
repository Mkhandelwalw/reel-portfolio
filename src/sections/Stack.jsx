import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import DepthText from '../components/DepthText'
import styles from './Stack.module.css'

const TOOLS = [
  {
    name: 'Adobe Premiere Pro',
    short: 'Premiere',
    category: 'POST-PRODUCTION',
    desc: 'Primary editing suite for long-form, commercial, and professional timeline cuts.',
    logoImg: 'https://cdn.worldvectorlogo.com/logos/adobe-premiere-pro-cc-2019.svg',
    fallbackSvg: (
      <svg viewBox="0 0 50 50" width="48" height="48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="50" height="50" rx="10" fill="#00005B"/>
        <rect x="1" y="1" width="48" height="48" rx="9" stroke="#9999FF" strokeWidth="1.5" strokeOpacity="0.4"/>
        <text x="8.5" y="35" fontFamily="Arial Black, sans-serif" fontWeight="900" fontSize="25" fill="#9999FF">Pr</text>
      </svg>
    ),
    color: '#9999FF',
    level: 95,
  },
  {
    name: 'CapCut PC',
    short: 'CapCut',
    category: 'SHORT-FORM CONTENT',
    desc: 'Speed editing, auto-captions, keyframes, and fast social media content delivery.',
    logoImg: '/logos/capcut-icon.webp',
    color: '#e8ff47',
    level: 94,
  },
  {
    name: 'Higgsfield AI',
    short: 'Higgsfield',
    category: 'GEN AI VIDEO',
    desc: 'Generative AI video platform for dynamic camera motion and realistic character generation.',
    logoImg: '/logos/Higgsfield AI Logo - Colored - zonalogo.com.svg',
    color: '#bf5af2',
    level: 90,
  },
  {
    name: 'Arcads AI',
    short: 'Arcads',
    category: 'GEN AI ADS',
    desc: 'AI actor generation for high-converting video ads and creator hooks.',
    logoImg: '/logos/images.png',
    color: '#00d4ff',
    level: 92,
  },
  {
    name: 'InVideo AI',
    short: 'InVideo',
    category: 'GEN AI SCRIPT-TO-VIDEO',
    desc: 'Prompt-to-video workflow, AI narration synthesis, and rapid footage assembly.',
    logoImg: '/logos/logo_black_in_02bf7cb665.webp',
    color: '#ff4d6d',
    level: 88,
  },
  {
    name: 'Dreamina AI',
    short: 'Dreamina',
    category: 'GEN AI VISUALS',
    desc: 'ByteDance generative AI image & video creator for realistic assets and motion graphics.',
    fallbackSvg: (
      <svg viewBox="0 0 50 50" width="48" height="48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="50" height="50" rx="10" fill="#041810"/>
        <rect x="1" y="1" width="48" height="48" rx="9" stroke="#30d158" strokeWidth="1.5" strokeOpacity="0.4"/>
        <path d="M25 12L28 22L38 25L28 28L25 38L22 28L12 25L22 22L25 12Z" fill="#30d158"/>
        <circle cx="36" cy="14" r="2.5" fill="#e8ff47"/>
      </svg>
    ),
    color: '#30d158',
    level: 90,
  },
]

export default function Stack() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-15%' })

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
          <div style={{ margin: '16px 0 24px' }}>
            <DepthText
              text="THE TOOLS"
              layers={26}
              depth={2.2}
              faceColor="#ffffff"
              depthColor="#00d4ff"
              fontSize="clamp(2.5rem, 6.5vw, 5rem)"
              fontWeight={900}
            />
          </div>
          <p className={styles.sub}>
            Every craftsman has their instruments. These are mine.
          </p>
        </motion.div>

        <div className={styles.cards}>
          {TOOLS.map((tool, i) => (
            <motion.div
              key={tool.name}
              className={styles.card}
              style={{ '--tool-color': tool.color }}
              initial={{ opacity: 0, y: 60, rotateX: 20 }}
              animate={inView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.15 + i * 0.15, ease: [0.25, 1, 0.5, 1] }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
            >
              <div className={styles.cardHeader}>
                {/* Official logo or fallback SVG */}
                <motion.div
                  className={styles.iconWrap}
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }}
                >
                  {tool.logoImg ? (
                    <img
                      src={tool.logoImg}
                      alt={tool.name}
                      className={styles.officialLogo}
                      onError={(e) => {
                        if (tool.fallbackSvg) {
                          e.target.style.display = 'none';
                        }
                      }}
                    />
                  ) : (
                    tool.fallbackSvg || tool.icon
                  )}
                </motion.div>
                <span className={styles.categoryBadge}>{tool.category}</span>
              </div>

              <h3 className={styles.toolName}>{tool.name}</h3>
              <p className={styles.toolDesc}>{tool.desc}</p>

              {/* Proficiency bar */}
              <div className={styles.barWrap}>
                <div className={styles.barLabel}>
                  <span>Proficiency</span>
                  <span>{tool.level}%</span>
                </div>
                <div className={styles.barTrack}>
                  <motion.div
                    className={styles.barFill}
                    initial={{ width: 0 }}
                    animate={inView ? { width: tool.level + '%' } : {}}
                    transition={{ duration: 1.2, delay: 0.6 + i * 0.15, ease: [0.25, 1, 0.5, 1] }}
                  />
                </div>
              </div>

              {/* Glow */}
              <div className={styles.cardGlow} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
