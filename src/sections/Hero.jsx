import { useRef, useState, useEffect } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import DepthText from '../components/DepthText'
import MaskedHeading from '../components/MaskedHeading'
import styles from './Hero.module.css'

// Container stagger animation variants
const containerVariants = {
  hidden: { opacity: 0, scale: 0.92, y: 30 },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 1,
      ease: [0.16, 1, 0.3, 1],
      staggerChildren: 0.12,
      delayChildren: 0.2,
    },
  },
}

const itemFadeUp = {
  hidden: { opacity: 0, y: 30, filter: 'blur(8px)' },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
}

const scalePop = {
  hidden: { opacity: 0, scale: 0.8 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
  },
}

export default function Hero() {
  const cardRef = useRef(null)

  // Detect mobile to skip 3D effects
  const [isMobile, setIsMobile] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)')
    setIsMobile(mq.matches)
    const handler = (e) => setIsMobile(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  // Mouse position values normalized between -0.5 and 0.5
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  // Smooth springs for card rotation
  const mouseX = useSpring(x, { stiffness: 200, damping: 22 })
  const mouseY = useSpring(y, { stiffness: 200, damping: 22 })

  // 3D rotation transforms
  const rotateX = useTransform(mouseY, [-0.5, 0.5], [14, -14])
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-14, 14])

  // Parallax shifts for floating micro elements
  const floatX1 = useTransform(mouseX, [-0.5, 0.5], [-20, 20])
  const floatY1 = useTransform(mouseY, [-0.5, 0.5], [-20, 20])

  const floatX2 = useTransform(mouseX, [-0.5, 0.5], [25, -25])
  const floatY2 = useTransform(mouseY, [-0.5, 0.5], [25, -25])

  // Specular shine spotlight position (% offset)
  const shineSpotX = useTransform(mouseX, [-0.5, 0.5], [15, 85])
  const shineSpotY = useTransform(mouseY, [-0.5, 0.5], [15, 85])

  const handleMouseMove = (e) => {
    if (!cardRef.current || isMobile) return
    const rect = cardRef.current.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const mouseXPos = e.clientX - rect.left
    const mouseYPos = e.clientY - rect.top
    x.set(mouseXPos / width - 0.5)
    y.set(mouseYPos / height - 0.5)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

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
          style={{
            rotateX,
            rotateY,
            transformStyle: 'preserve-3d',
          }}
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          {/* Cursor Specular Shine Overlay */}
          <motion.div
            className={styles.cardShine}
            style={{
              background: useTransform(
                [shineSpotX, shineSpotY],
                ([sx, sy]) =>
                  `radial-gradient(800px circle at ${sx}% ${sy}%, rgba(255, 255, 255, 0.12), transparent 45%)`
              ),
            }}
          />

          {/* Card Border Spotlight effect */}
          <div className={styles.cardBorderGlow} />

          {/* Floating Micro Satellites around Card */}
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
            <motion.div
              variants={scalePop}
              className={styles.imgCol}
              style={isMobile ? {} : { translateZ: '45px' }}
            >
              <div className={styles.imgFrame}>
                <img
                  src="/final mayank.jpg"
                  alt="Mayank Khandelwal"
                  className={styles.img}
                />
                <div className={styles.frameCornerTL} />
                <div className={styles.frameCornerBR} />
                <div className={styles.imgOverlayGlow} />
              </div>

              {/* Status Badge */}
              <motion.div
                className={styles.badge}
                style={isMobile ? {} : { translateZ: '65px' }}
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
              >
                <span className={styles.badgeDot} />
                Available for projects
              </motion.div>
            </motion.div>

            {/* Right: Text & Actions */}
            <div className={styles.textCol} style={isMobile ? {} : { translateZ: '35px' }}>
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
                  Watch Reel
                  <span className={styles.btnArrow}>→</span>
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

