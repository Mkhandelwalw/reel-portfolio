import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import DepthText from '../components/DepthText'
import VideoCard from '../components/VideoCard'
import styles from './Projects.module.css'

// To add a video: put name.mp4 and name.webp (preview image) in public/work, then add it here.
// `ratio` is the shape of the video frame.
const VIDEOS = [
  {
    id: 1,
    title: 'Next Shift',
    category: 'AI Film',
    client: 'AI-generated film with Fabion Kallaku',
    duration: 'REEL 01',
    src: '/work/next-shift.mp4',
    thumb: '/work/next-shift.webp',
    color: '#e8ff47',
    ratio: '16 / 9',
  },
  {
    id: 2,
    title: 'Sketch to elephant',
    category: 'Talking Head & AI',
    client: 'Talking head and AI video',
    duration: 'REEL 02',
    src: '/work/elephant.mp4',
    thumb: '/work/elephant.webp',
    color: '#ff4d6d',
    ratio: '9 / 16',
  },
  {
    id: 3,
    title: 'Epic Saga',
    category: 'AI Anime',
    client: 'Anime action made with Kling AI',
    duration: 'REEL 03',
    src: '/work/epic-saga.mp4',
    thumb: '/work/epic-saga.webp',
    color: '#00d4ff',
    ratio: '9 / 16',
  },
  {
    id: 4,
    title: 'Santa on camera',
    category: 'AI Story',
    client: 'AI-generated Christmas story',
    duration: 'REEL 04',
    src: '/work/santa.mp4',
    thumb: '/work/santa.webp',
    color: '#e8ff47',
    ratio: '16 / 9',
  },
  {
    id: 5,
    title: 'The Ultimate Opportunist',
    category: 'AI Short',
    client: 'AI-generated New Year short',
    duration: 'REEL 05',
    src: '/work/opportunist.mp4',
    thumb: '/work/opportunist.webp',
    color: '#ff4d6d',
    ratio: '4 / 3',
  },
]

// Paste the public Google Drive folder link here. The live site hides the box while this is empty.
const DRIVE_LINK = ''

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

      {/* Video grid */}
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

      {/* Full portfolio on Google Drive */}
      {(DRIVE_LINK || import.meta.env.DEV) && (
        <motion.a
          className={styles.more}
          href={DRIVE_LINK || undefined}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <span className={styles.moreText}>
            <span className={styles.moreTitle}>More videos in my full portfolio</span>
            <span className={styles.moreSub}>Browse the rest of my reels and AI videos on Google Drive</span>
            <span className={styles.moreBtn}>Open full portfolio <span aria-hidden="true">→</span></span>
          </span>
          <span className={styles.moreStack} aria-hidden="true">
            {[VIDEOS[2], VIDEOS[0], VIDEOS[1]].map((v) => (
              <img key={v.id} src={v.thumb} alt="" loading="lazy" />
            ))}
          </span>
        </motion.a>
      )}

      {/* Client profile */}
      <motion.div
        className={styles.driveCtaArea}
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        <a
          href="https://www.instagram.com/fabionkallaku"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.driveBtn}
        >
          <div className={styles.driveBtnContent}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M19 19H5V5H12V3H5C3.89 3 3 3.9 3 5V19C3 20.1 3.89 21 5 21H19C20.1 21 21 20.1 21 19V12H19V19ZM14 3V5H17.59L7.76 14.83L9.17 16.24L19 6.41V10H21V3H14Z" fill="currentColor"/>
            </svg>
            <span>WORKED WITH FABION KALLAKU — @FABIONKALLAKU ON INSTAGRAM</span>
          </div>
          <span className={styles.driveArrow}>→</span>
        </a>
      </motion.div>
    </section>
  )
}

