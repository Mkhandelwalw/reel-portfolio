import { useRef, useState, useEffect } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import useDeviceTier from '../hooks/useDeviceTier'
import styles from './Hero.module.css'

// ─── Animation variants (desktop / high-tier only) ───────────────────────────
const containerVariants = {
  hidden: { opacity: 0, scale: 0.94, y: 24 },
  show: {
    opacity: 1, scale: 1, y: 0,
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1], staggerChildren: 0.1, delayChildren: 0.15 },
  },
}

const itemFadeUp = {
  hidden: { opacity: 0, y: 24 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] } },
}

const scalePop = {
  hidden: { opacity: 0, scale: 0.85 },
  show:   { opacity: 1, scale: 1, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
}

// ─── Static (no-animation) wrappers for low-end devices ──────────────────────
// These are plain divs with full opacity — zero JavaScript animation cost.
const Static = ({ children, className, style }) => (
  <div className={className} style={style}>{children}</div>
)
const StaticH1 = ({ children, className }) => (
  <h1 className={className}>{children}</h1>
)
const StaticP = ({ children, className }) => (
  <p className={className}>{children}</p>
)

export default function Hero() {
  const cardRef  = useRef(null)
  const tier     = useDeviceTier()           // 'low' | 'medium' | 'high'
  const isMobile = tier !== 'high'           // medium + low = mobile path

  // Mouse position values (desktop only — not used on mobile)
  const x      = useMotionValue(0)
  const y      = useMotionValue(0)
  const mouseX = useSpring(x, { stiffness: 200, damping: 22 })
  const mouseY = useSpring(y, { stiffness: 200, damping: 22 })

  const rotateX   = useTransform(mouseY, [-0.5, 0.5], [14, -14])
  const rotateY   = useTransform(mouseX, [-0.5, 0.5], [-14, 14])
  const floatX1   = useTransform(mouseX, [-0.5, 0.5], [-20, 20])
  const floatY1   = useTransform(mouseY, [-0.5, 0.5], [-20, 20])
  const floatX2   = useTransform(mouseX, [-0.5, 0.5], [25, -25])
  const floatY2   = useTransform(mouseY, [-0.5, 0.5], [25, -25])
  const shineSpotX = useTransform(mouseX, [-0.5, 0.5], [15, 85])
  const shineSpotY = useTransform(mouseY, [-0.5, 0.5], [15, 85])

  const handleMouseMove = (e) => {
    if (!cardRef.current || isMobile) return
    const rect = cardRef.current.getBoundingClientRect()
    x.set((e.clientX - rect.left) / rect.width  - 0.5)
    y.set((e.clientY - rect.top)  / rect.height - 0.5)
  }
  const handleMouseLeave = () => { x.set(0); y.set(0) }

  // ─── LOW-END render ── zero animations, plain HTML ─────────────────────────
  if (tier === 'low') {
    return (
      <section id="hero" className={styles.heroStage}>
        <div className={styles.cardContainer}>
          <div className={styles.floatingCard}>
            <div className={styles.cardInner}>
              {/* Profile Image */}
              <div className={styles.imgCol} style={{ maxWidth: 200, margin: '0 auto' }}>
                <div className={styles.imgFrame}>
                  <img
                    src="/final mayank.jpg"
                    alt="Mayank Khandelwal"
                    className={styles.img}
                    loading="eager"
                    decoding="sync"
                  />
                </div>
                <div className={styles.badge}>
                  <span className={styles.badgeDot} />
                  Available for projects
                </div>
              </div>

              {/* Text */}
              <div className={styles.textCol}>
                <p className={styles.eyebrow}>AI Video Specialist &amp; Creative Manager</p>
                <h1 className={styles.name}>
                  Mayank<br />
                  <em className={styles.nameItalic}>Khandelwal</em>
                </h1>
                <p className={styles.bio}>
                  Specialising in AI video workflows, generative content creation,
                  short-form influencer reels, and end-to-end creative management —
                  turning raw concepts into high-converting visual stories.
                </p>
                <div className={styles.ctas}>
                  <a href="#projects" className={styles.btnPrimary}>
                    Watch Reel <span className={styles.btnArrow}>→</span>
                  </a>
                  <a href="#contact" className={styles.btnSecondary}>Let's Connect</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    )
  }

  // ─── MEDIUM-END render ── simple fade-in, no 3D, no blobs ──────────────────
  if (tier === 'medium') {
    return (
      <section id="hero" className={styles.heroStage}>
        <div className={styles.cardContainer}>
          <motion.div
            className={styles.floatingCard}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <div className={styles.cardInner}>
              {/* Profile Image */}
              <motion.div
                className={styles.imgCol}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <div className={styles.imgFrame}>
                  <img
                    src="/final mayank.jpg"
                    alt="Mayank Khandelwal"
                    className={styles.img}
                    loading="eager"
                  />
                  <div className={styles.frameCornerTL} />
                  <div className={styles.frameCornerBR} />
                </div>
                <div className={styles.badge}>
                  <span className={styles.badgeDot} />
                  Available for projects
                </div>
              </motion.div>

              {/* Text */}
              <motion.div
                className={styles.textCol}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.2, ease: 'easeOut' }}
              >
                <p className={styles.eyebrow}>AI Video Specialist &amp; Creative Manager</p>
                <h1 className={styles.name}>
                  Mayank<br />
                  <em className={styles.nameItalic}>Khandelwal</em>
                </h1>
                <p className={styles.bio}>
                  Specialising in AI video workflows, generative content creation,
                  short-form influencer reels, and end-to-end creative management —
                  turning raw concepts into high-converting visual stories.
                </p>
                <div className={styles.ctas}>
                  <a href="#projects" className={styles.btnPrimary}>
                    Watch Reel <span className={styles.btnArrow}>→</span>
                  </a>
                  <a href="#contact" className={styles.btnSecondary}>Let's Connect</a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    )
  }

  // ─── HIGH-END render ── full 3D card, blobs, parallax satellites ───────────
  return (
    <section id="hero" className={styles.heroStage}>
      {/* Background ambient lighting and 3D grid */}
      <div className={styles.bgGrid} />
      <div className={styles.blob1} />
      <div className={styles.blob2} />
      <div className={styles.blob3} />

      {/* Main 3D Floating Stage */}
      <div
        className={styles.cardContainer}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <motion.div
          ref={cardRef}
          className={styles.floatingCard}
          style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          {/* Cursor Specular Shine */}
          <motion.div
            className={styles.cardShine}
            style={{
              background: useTransform(
                [shineSpotX, shineSpotY],
                ([sx, sy]) =>
                  `radial-gradient(800px circle at ${sx}% ${sy}%, rgba(255,255,255,0.12), transparent 45%)`
              ),
            }}
          />
          <div className={styles.cardBorderGlow} />

          {/* Floating Micro Satellites */}
          <motion.div
            className={`${styles.satellite} ${styles.satTopLeft}`}
            style={{ x: floatX1, y: floatY1, translateZ: '70px' }}
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span className={styles.satIcon}>🤖</span>
            <div>
              <div className={styles.satTitle}>AI Video Specialist</div>
              <div className={styles.satSub}>Generative Content Workflows</div>
            </div>
          </motion.div>

          <motion.div
            className={`${styles.satellite} ${styles.satBottomRight}`}
            style={{ x: floatX2, y: floatY2, translateZ: '80px' }}
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          >
            <span className={styles.satIcon}>⚡</span>
            <div>
              <div className={styles.satTitle}>200+ Videos</div>
              <div className={styles.satSub}>Delivered Worldwide</div>
            </div>
          </motion.div>

          {/* Inner Card Content */}
          <div className={styles.cardInner}>
            {/* Left: Profile Image & Badge */}
            <motion.div variants={scalePop} className={styles.imgCol} style={{ translateZ: '45px' }}>
              <div className={styles.imgFrame}>
                <img src="/final mayank.jpg" alt="Mayank Khandelwal" className={styles.img} />
                <div className={styles.frameCornerTL} />
                <div className={styles.frameCornerBR} />
                <div className={styles.imgOverlayGlow} />
              </div>
              <motion.div
                className={styles.badge}
                style={{ translateZ: '65px' }}
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
              >
                <span className={styles.badgeDot} />
                Available for projects
              </motion.div>
            </motion.div>

            {/* Right: Text & Actions */}
            <div className={styles.textCol} style={{ translateZ: '35px' }}>
              <motion.p variants={itemFadeUp} className={styles.eyebrow}>
                AI Video Specialist &amp; Creative Manager
              </motion.p>
              <motion.h1 variants={itemFadeUp} className={styles.name}>
                Mayank<br />
                <em className={styles.nameItalic}>Khandelwal</em>
              </motion.h1>
              <motion.p variants={itemFadeUp} className={styles.bio}>
                Specialising in AI video workflows, generative content creation, short-form influencer reels,
                and end-to-end creative management — turning raw concepts into high-converting visual stories.
              </motion.p>
              <motion.div variants={itemFadeUp} className={styles.ctas}>
                <a href="#projects" className={styles.btnPrimary} data-cursor>
                  Watch Reel <span className={styles.btnArrow}>→</span>
                </a>
                <a href="#contact" className={styles.btnSecondary} data-cursor>
                  Let's Connect
                </a>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className={styles.scrollHint}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
      >
        <motion.div
          className={styles.scrollLine}
          animate={{ scaleY: [0, 1, 0], y: [0, 20, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <span>SCROLL</span>
      </motion.div>
    </section>
  )
}
