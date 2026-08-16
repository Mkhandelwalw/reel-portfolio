// VideoCard.jsx — individual video card with lightbox-style iframe embed
import { useState } from 'react'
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
          <img src={video.thumb} alt={video.title} className={styles.thumbImg} />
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
      <AnimatePresence>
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
              <iframe
                src={
                  video.src.includes('drive.google.com')
                    ? (video.src.includes('/preview') ? video.src : video.src.replace(/\/view.*/, '/preview'))
                    : (video.src.includes('?') ? `${video.src}&autoplay=1` : `${video.src}?autoplay=1`)
                }
                title={video.title}
                className={styles.iframe}
                allow="autoplay; fullscreen"
                allowFullScreen
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
