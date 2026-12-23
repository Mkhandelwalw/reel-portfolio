import { motion, useInView, AnimatePresence } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import DepthText from '../components/DepthText'
import DepthCarousel from '../components/DepthCarousel'
import useDeviceTier from '../hooks/useDeviceTier'
import styles from './Experience.module.css'

const EXPERIENCES = [
  {
    id: 'exp-1',
    chapterNum: 'CHAPTER ONE',
    chapterTitle: 'THE BEGINNING',
    chapterSub: 'Building the foundation through real client projects and creative exploration.',
    title: 'FREELANCE VIDEO EDITOR',
    company: 'Independent Client Work',
    period: 'JULY 2025 — DECEMBER 2025',
    status: 'FREELANCE',
    paragraphs: [
      'Started working as a freelance video editor and spent the first 5–6 months building my foundation through real client projects.',
      'During this period I learned different editing styles, storytelling, pacing, motion, content patterns and creative tools while understanding how to turn raw footage into engaging content.'
    ],
    tags: ['VIDEO EDITING', 'STORYTELLING', 'MOTION', 'SOCIAL CONTENT', 'CREATIVE TOOLS'],
    highlights: [
      { val: '5–6 MONTHS', label: 'FREELANCE DURATION' },
      { val: 'FOUNDATION', label: 'CREATIVE MASTERY' }
    ],
    accent: '#e8ff47'
  },
  {
    id: 'exp-2',
    chapterNum: 'CHAPTER TWO',
    chapterTitle: 'THE BRANDS SKY',
    chapterSub: 'Joining an early-stage startup and scaling into workflow management.',
    title: 'JUNIOR VIDEO EDITOR → MANAGER',
    company: 'TheBrandsky',
    period: 'FEBRUARY 2026 — PRESENT',
    status: 'FULL-TIME',
    paragraphs: [
      'Joined TheBrandsky as a Junior Video Editor at an early-stage startup.',
      'Started primarily with video editing and gradually expanded into scripting, AI-assisted video creation, pre-production and post-production.',
      'I now work on content for foreign influencers and have taken ownership of much more of the complete creative workflow.'
    ],
    tags: ['VIDEO EDITING', 'AI VIDEO', 'SCRIPTING', 'PRE-PRODUCTION', 'POST-PRODUCTION', 'CONTENT WORKFLOW'],
    highlights: [
      { val: '2026', label: 'JOINED THEBRANDSKY' },
      { val: 'GLOBAL CREATORS', label: 'FOREIGN INFLUENCERS' }
    ],
    accent: '#00d4ff'
  },
  {
    id: 'exp-3',
    chapterNum: 'CHAPTER THREE',
    chapterTitle: 'THE ROLE TODAY',
    chapterSub: 'Managing the complete end-to-end creative production pipeline for foreign creators at TheBrandsky.',
    title: 'CREATIVE / VIDEO EDITING MANAGER',
    company: 'TheBrandsky',
    period: '2026 — PRESENT',
    status: 'CURRENT',
    isCurrent: true,
    paragraphs: [
      'Currently handling the complete content process for foreign influencers — from the initial idea and scripting to pre-production, AI video generation, editing, revisions and final submission.',
      'The role has evolved from simply editing videos into managing the complete creative production pipeline.'
    ],
    tags: ['AI VIDEO', 'SCRIPTING', 'PRE-PRODUCTION', 'VIDEO EDITING', 'POST-PRODUCTION', 'CREATIVE MANAGEMENT'],
    highlights: [
      { val: 'FULL PIPELINE', label: 'END-TO-END MANAGEMENT' },
      { val: 'CREATIVE WORKFLOW', label: 'COMPLETE PRODUCTION' }
    ],
    accent: '#e8ff47'
  }
]

export default function Experience() {
  const sectionRef = useRef(null)
  const inView = useInView(sectionRef, { once: true, margin: '-10%' })
  const [activeIdx, setActiveIdx] = useState(0)
  const tier = useDeviceTier()

  const [carouselConfig, setCarouselConfig] = useState({
    cardWidth: 520,
    cardHeight: 560,
    depth: 180,
    spread: 70,
    visibleCards: 3,
  })

  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth
      // Low-end devices: no carousel at all
      if (tier === 'low') return
      if (w <= 480) {
        setCarouselConfig({
          cardWidth: Math.min(300, w - 32),
          cardHeight: 470,
          depth: tier === 'medium' ? 0 : 60,
          spread: tier === 'medium' ? 0 : 20,
          visibleCards: 1,
        })
      } else if (w <= 768) {
        setCarouselConfig({
          cardWidth: Math.min(380, w - 48),
          cardHeight: 500,
          depth: tier === 'medium' ? 0 : 100,
          spread: tier === 'medium' ? 0 : 35,
          visibleCards: tier === 'medium' ? 1 : 2,
        })
      } else if (w <= 1024) {
        setCarouselConfig({
          cardWidth: 440,
          cardHeight: 530,
          depth: 140,
          spread: 50,
          visibleCards: 3,
        })
      } else {
        setCarouselConfig({
          cardWidth: 520,
          cardHeight: 560,
          depth: 180,
          spread: 70,
          visibleCards: 3,
        })
      }
    }
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [tier])

  const currentExp = EXPERIENCES[activeIdx]

  // Map 3 chapters into carousel render items
  const carouselItems = EXPERIENCES.map((exp) => ({
    ...exp,
    render: (item, isActive) => (
      <div className={`${styles.card} ${isActive ? styles.cardActive : styles.cardDim}`} style={{ '--card-accent': item.accent }}>
        {/* Card Header */}
        <div className={styles.cardHeader}>
          <div>
            <div className={styles.chTag}>{item.chapterNum}</div>
            <h3 className={styles.title}>{item.title}</h3>
            <p className={styles.company}>{item.company}</p>
          </div>

          <div className={styles.periodCol}>
            <span className={styles.period}>{item.period}</span>
            <span className={`${styles.statusPill} ${item.isCurrent ? styles.statusCurrent : ''}`}>
              {item.status}
            </span>
          </div>
        </div>

        {/* Body Paragraphs */}
        <div className={styles.body}>
          {item.paragraphs.map((p, pIdx) => (
            <p key={pIdx} className={styles.paragraph}>
              {p}
            </p>
          ))}
        </div>

        {/* Skill/Tool Tags */}
        <div className={styles.tagsGroup}>
          <p className={styles.tagsLabel}>TAGS</p>
          <div className={styles.tags}>
            {item.tags.map(t => (
              <span key={t} className={styles.tag}>{t}</span>
            ))}
          </div>
        </div>

        {/* Career Highlights */}
        <div className={styles.highlightsRow}>
          {item.highlights.map(h => (
            <div key={h.label} className={styles.highlightItem}>
              <span className={styles.highlightVal} style={{ color: item.accent }}>{h.val}</span>
              <span className={styles.highlightLabel}>{h.label}</span>
            </div>
          ))}
        </div>
      </div>
    )
  }))

  // ─── LOW-END: Flat accordion card list, zero GSAP/3D ────────────────────────
  if (tier === 'low') {
    return (
      <section id="experience" className={styles.section} ref={sectionRef}>
        <div className={styles.inner} style={{ gridTemplateColumns: '1fr', gap: 24 }}>
          <div style={{ textAlign: 'center', paddingBottom: 16 }}>
            <p className={styles.eyebrow}>THE JOURNEY</p>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2rem, 8vw, 3.5rem)',
              color: '#fff',
              lineHeight: 1.1,
              margin: '12px 0'
            }}>
              {currentExp.chapterTitle}
            </h2>
            <p className={styles.sub}>{currentExp.chapterSub}</p>
          </div>

          {/* Simple chapter tab buttons */}
          <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 16 }}>
            {EXPERIENCES.map((exp, i) => (
              <button
                key={exp.id}
                onClick={() => setActiveIdx(i)}
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 12,
                  letterSpacing: 2,
                  padding: '8px 16px',
                  borderRadius: 4,
                  border: '1px solid',
                  borderColor: i === activeIdx ? exp.accent : 'rgba(255,255,255,0.15)',
                  background: i === activeIdx ? `${exp.accent}18` : 'transparent',
                  color: i === activeIdx ? exp.accent : 'rgba(255,255,255,0.5)',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                }}
              >
                {exp.chapterNum}
              </button>
            ))}
          </div>

          {/* Flat card */}
          <div
            className={`${styles.card} ${styles.cardActive}`}
            style={{ '--card-accent': currentExp.accent, margin: '0 auto', maxWidth: 500, width: '100%' }}
          >
            <div className={styles.cardHeader}>
              <div>
                <div className={styles.chTag}>{currentExp.chapterNum}</div>
                <h3 className={styles.title}>{currentExp.title}</h3>
                <p className={styles.company}>{currentExp.company}</p>
              </div>
              <div className={styles.periodCol}>
                <span className={styles.period}>{currentExp.period}</span>
                <span className={`${styles.statusPill} ${currentExp.isCurrent ? styles.statusCurrent : ''}`}>
                  {currentExp.status}
                </span>
              </div>
            </div>
            <div className={styles.body}>
              {currentExp.paragraphs.map((p, i) => <p key={i} className={styles.paragraph}>{p}</p>)}
            </div>
            <div className={styles.tagsGroup}>
              <p className={styles.tagsLabel}>TAGS</p>
              <div className={styles.tags}>
                {currentExp.tags.map(t => <span key={t} className={styles.tag}>{t}</span>)}
              </div>
            </div>
            <div className={styles.highlightsRow}>
              {currentExp.highlights.map(h => (
                <div key={h.label} className={styles.highlightItem}>
                  <span className={styles.highlightVal} style={{ color: currentExp.accent }}>{h.val}</span>
                  <span className={styles.highlightLabel}>{h.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    )
  }

  // ─── MEDIUM / HIGH: carousel (depth=0 for medium) ───────────────────────────
  return (
    <section id="experience" className={styles.section} ref={sectionRef}>
      <span className={`${styles.sectionNum} section-num`}>02</span>

      <div className={styles.inner}>
        {/* Left Sticky Editorial Column */}
        <div className={styles.leftCol}>
          <motion.div
            className={styles.stickyContent}
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.25, 1, 0.5, 1] }}
          >
            <p className={styles.eyebrow}>THE JOURNEY</p>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentExp.chapterNum}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35 }}
              >
                <span className={styles.chBadge}>{currentExp.chapterNum}</span>
                <div className={styles.titleWrap} style={{ margin: '12px 0 20px' }}>
                  <DepthText
                    text={currentExp.chapterTitle}
                    layers={26}
                    depth={2.2}
                    faceColor="#ffffff"
                    depthColor={currentExp.accent}
                    fontSize="clamp(2.1rem, 5.5vw, 4.4rem)"
                    fontWeight={900}
                  />
                </div>
                <p className={styles.sub}>{currentExp.chapterSub}</p>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Right 3D Depth Carousel Column */}
        <div className={styles.rightCol}>
          <div className={styles.carouselStage}>
            <DepthCarousel
              items={carouselItems}
              cardWidth={carouselConfig.cardWidth}
              cardHeight={carouselConfig.cardHeight}
              depth={carouselConfig.depth}
              spread={carouselConfig.spread}
              tilt={14}
              tiltDirection="right"
              perspective={1400}
              visibleCards={carouselConfig.visibleCards}
              falloff={0.2}
              blur={4}
              autoplay={true}
              autoplayDelay={3600}
              loop={true}
              onChange={(idx) => setActiveIdx(idx)}
            />
          </div>
        </div>
      </div>
    </section>
  )
}


