import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import DepthText from '../components/DepthText'
import DepthCarousel from '../components/DepthCarousel'
import VideoCard from '../components/VideoCard'
import styles from './Projects.module.css'

// 3 Featured Reels
const VIDEOS = [
  {
    id: 1,
    title: 'The Cinematic Edit',
    category: 'Cinematic Reel',
    client: 'TheBrandsky Showcase',
    duration: 'REEL 01',
    src: 'https://drive.google.com/file/d/1K1ULDbiBwj9VYZtXBlLDfmTiQt_DIaYz/preview',
    thumb: '/Screenshot 2026-08-16 150724.png',
    color: '#e8ff47',
  },
  {
    id: 2,
    title: 'Company AI Intro',
    category: 'Gen AI Intro',
    client: 'TheBrandsky Creators',
    duration: 'REEL 02',
    src: 'https://drive.google.com/file/d/1pebegUYT65lFppnMj27dl4NzlSRq0I1e/preview',
    thumb: '/Screenshot 2026-08-16 150322.png',
    color: '#ff4d6d',
  },
  {
    id: 3,
    title: 'Talking Head Visual',
    category: 'Talking Head & Motion',
    client: 'TheBrandsky & Global Pipeline',
    duration: 'REEL 03',
    src: 'https://drive.google.com/file/d/1EUAOCSQnUMUNkUGIA_zo09nj0T-4rvoh/preview',
    thumb: '/Screenshot 2026-08-16 150350.png',
    color: '#00d4ff',
  },
]

export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })

  return (
    <section id="projects" className={styles.section} ref={ref}>
      <span className={styles.sectionNum}>03</span>

      {/* Header */}
      <div className={styles.header}>
        <motion.p
          className={styles.eyebrow}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          Selected Works
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.1 }}
          style={{ marginTop: '16px' }}
        >
          <DepthText
            text="THE REEL"
            layers={28}
            depth={2.2}
            faceColor="#ffffff"
            depthColor="#ff4d6d"
            fontSize="clamp(2.8rem, 8vw, 5.8rem)"
            fontWeight={900}
          />
        </motion.div>
      </div>

      {/* 3 Video grid */}
      <div className={styles.grid}>
        {VIDEOS.map((video, i) => (
          <motion.div
            key={video.id}
            initial={{ opacity: 0, y: 60, scale: 0.95 }}
            animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 + i * 0.12, ease: [0.25, 1, 0.5, 1] }}
          >
            <VideoCard video={video} />
          </motion.div>
        ))}
      </div>

      {/* Drive Portfolio CTA */}
      <motion.div
        className={styles.driveCtaArea}
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        <a
          href="https://drive.google.com/drive/folders/1b4t-VhBv8cqEMu2xNZ7x0SdlyJd200bk?usp=sharing"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.driveBtn}
        >
          <div className={styles.driveBtnContent}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M19 19H5V5H12V3H5C3.89 3 3 3.9 3 5V19C3 20.1 3.89 21 5 21H19C20.1 21 21 20.1 21 19V12H19V19ZM14 3V5H17.59L7.76 14.83L9.17 16.24L19 6.41V10H21V3H14Z" fill="currentColor"/>
            </svg>
            <span>FOR MORE WORK — CLICK HERE TO VIEW GOOGLE DRIVE PORTFOLIO</span>
          </div>
          <span className={styles.driveArrow}>→</span>
        </a>
      </motion.div>
    </section>
  )
}

