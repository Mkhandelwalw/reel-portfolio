import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import CareerGraphic from '../components/CareerGraphic'
import DepthText from '../components/DepthText'
import styles from './Contact.module.css'

const TUNNEL_COLORS = ['#e8ff47', '#00d4ff', '#e8ff47', '#ff6d87']

const LINKS = [
  {
    label: 'Instagram',
    handle: '@mk_visuals19',
    href: 'https://instagram.com/mk_visuals19',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
        <circle cx="12" cy="12" r="4"/>
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
      </svg>
    ),
    color: '#ff4d6d',
  },
  {
    label: 'LinkedIn',
    handle: 'Mayank Khandelwal',
    href: 'https://www.linkedin.com/in/mayank-khandelwal-319bb7372',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
      </svg>
    ),
    color: '#0a66c2',
  },
  {
    label: 'Email',
    handle: 'mkhandelwalw@gmail.com',
    href: 'mailto:mkhandelwalw@gmail.com',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="4" width="20" height="16" rx="2"/>
        <path d="m2 7 10 7 10-7"/>
      </svg>
    ),
    color: '#00d4ff',
  },
  {
    label: 'WhatsApp',
    handle: '+91 7057871895',
    href: 'https://wa.me/917057871895',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.81 9.81 0 0 0 12.04 2zm.01 1.67c4.54 0 8.24 3.7 8.24 8.24 0 2.2-.86 4.27-2.42 5.82a8.17 8.17 0 0 1-5.82 2.42c-1.47 0-2.91-.39-4.17-1.14l-.3-.18-3.1.81.83-3.02-.2-.31a8.21 8.21 0 0 1-1.26-4.4c0-4.54 3.7-8.24 8.24-8.24z"/>
      </svg>
    ),
    color: '#25D366',
  },
]

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })
  const onScreen = useInView(ref)

  return (
    <section id="contact" className={styles.section} ref={ref}>
      {/* Cinematic radial burst */}
      <div className={styles.burst} />
      <CareerGraphic className={styles.frames} shape="tunnel" color="#e8ff47" palette={TUNNEL_COLORS} center active={onScreen} />

      <div className={styles.inner}>
        {/* Big outro text */}
        <motion.div
          className={styles.outro}
          initial={{ opacity: 0, y: 60 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.25, 1, 0.5, 1] }}
        >
          <p className={styles.eyebrow}>LET'S CONNECT</p>
          <div style={{ margin: '16px 0 24px' }}>
            <DepthText
              text="LET'S CREATE"
              layers={30}
              depth={2.2}
              faceColor="#ffffff"
              depthColor="#e8ff47"
              fontSize="clamp(4rem, 13.5vw, 12.5rem)"
              fontWeight={900}
            />
          </div>
          <p className={styles.sub}>
            Open to freelance projects, brand collaborations,<br/>
            and full-time opportunities.
          </p>
        </motion.div>

        {/* Contact cards */}
        <div className={styles.grid}>
          {LINKS.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              className={styles.card}
              style={{ '--link-color': link.color }}
              data-cursor
              initial={{ opacity: 0, y: 40, scale: 0.94 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.7, delay: 0.3 + i * 0.1, ease: [0.25, 1, 0.5, 1] }}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
            >
              <span className={styles.cardIcon}>{link.icon}</span>
              <div>
                <span className={styles.cardLabel}>{link.label}</span>
                <span className={styles.cardHandle}>{link.handle}</span>
              </div>
              <span className={styles.cardArrow}>→</span>
              <div className={styles.cardGlow} />
            </motion.a>
          ))}
        </div>

        {/* Footer credit */}
        <motion.p
          className={styles.credit}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 1.2, duration: 1 }}
        >
          © {new Date().getFullYear()} Mayank Khandelwal. Crafted frame by frame.
        </motion.p>
      </div>
    </section>
  )
}

