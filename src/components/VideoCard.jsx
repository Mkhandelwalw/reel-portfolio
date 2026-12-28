// VideoCard.jsx — individual video card with lightbox player
import { useState } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import styles from './VideoCard.module.css'

export default function VideoCard({ video }) {
  const [playing, setPlaying] = useState(false)

  return (
    <>
      <div className={styles.card} data-cursor onClick={() => setPlaying(true)}
        style={{ '--accent-color': video.color }}
      >
        {/* Thumbnail */}
        <div className={styles.thumb}>
          <img src={video.thumb} alt={video.title} className={styles.thumbImg} loading="lazy" decoding="async" />
          <div className={styles.thumbOverlay} />

          {/* Play button */}
          <motion.div
            className={styles.playBtn}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z"/>
            </svg>
          </motion.div>

          {/* Duration chip */}
          <span className={styles.duration}>{video.duration}</span>
        </div>

        {/* Card info */}
        <div className={styles.info}>
          <span className={styles.category}>{video.category}</span>
          <h3 className={styles.title}>{video.title}</h3>
          <p className={styles.client}>{video.client}</p>
        </div>

        {/* Hover accent bar */}
        <div className={styles.accentBar} />
      </div>

      {/* Lightbox modal */}
      {createPortal(<AnimatePresence>
        {playing && (
          <motion.div
            className={styles.modal}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setPlaying(false)}
          >
            <motion.div
              className={styles.modalInner}
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
              onClick={e => e.stopPropagation()}
            >
              <button className={styles.closeBtn} onClick={() => setPlaying(false)}>✕</button>
              <video
                src={video.src}
                poster={video.thumb}
                className={styles.video}
                style={{ aspectRatio: video.ratio }}
                controls
                autoPlay
                playsInline
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>, document.body)}
    </>
  )
}
