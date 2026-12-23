import { useRef, useState } from 'react'
import styles from './Projects.module.css'

// To add a video: put name.mp4 and name.webp (preview image) in public/work, then add it here.
// `shape` is the real frame of the video: feature/wide = 16:9, classic = 4:3, tall = 9:16.
const VIDEOS = [
  { file: 'next-shift',  title: 'Next Shift',               category: 'AI-generated film with Fabion Kallaku', shape: 'feature' },
  { file: 'elephant',    title: 'Sketch to elephant',       category: 'Talking head and AI video',             shape: 'tall' },
  { file: 'epic-saga',   title: 'Epic Saga',                category: 'Anime action made with Kling AI',       shape: 'tall' },
  { file: 'santa',       title: 'Santa on camera',          category: 'AI-generated Christmas story',          shape: 'wide' },
  { file: 'opportunist', title: 'The Ultimate Opportunist', category: 'AI-generated New Year short',           shape: 'classic' },
]

const CLIENT = {
  name: 'Fabion Kallaku',
  about: 'AI educator and agency founder',
  handle: '@fabionkallaku',
  href: 'https://www.instagram.com/fabionkallaku',
}

export default function Projects() {
  const dialogRef = useRef(null)
  const [video, setVideo] = useState(null)

  const open = (v) => {
    setVideo(v)
    dialogRef.current.showModal()
  }
  const close = () => dialogRef.current.close()

  return (
    <section id="projects">
      <div className="wrap">
        <h2 className="section-title">Selected work</h2>

        <div className={styles.grid}>
          {VIDEOS.map((v) => (
            <button
              key={v.file}
              type="button"
              className={`${styles.reel} ${styles[v.shape]}`}
              onClick={() => open(v)}
              aria-label={`Play ${v.title}`}
            >
              <span className={styles.frame}>
                <img src={`/work/${v.file}.webp`} alt="" loading="lazy" />
                <span className={styles.play}>
                  <svg width="16" height="18" viewBox="0 0 14 16" aria-hidden="true"><path d="M0 0v16l14-8z" fill="currentColor" /></svg>
                </span>
              </span>
              <span className={styles.title}>{v.title}</span>
              <span className={styles.category}>{v.category}</span>
            </button>
          ))}
        </div>

        <a className={styles.client} href={CLIENT.href} target="_blank" rel="noopener noreferrer">
          <span className={styles.clientLabel}>Worked with</span>
          <span className={styles.clientName}>{CLIENT.name}</span>
          <span className={styles.clientAbout}>
            {CLIENT.about}
            <span className={styles.handle}>{CLIENT.handle} on Instagram</span>
          </span>
        </a>
      </div>

      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-label={video?.title}
        data-lenis-prevent
        onClose={(e) => { if (!e.currentTarget.open) setVideo(null) }}
        onClick={(e) => { if (e.target === e.currentTarget) close() }}
      >
        {video && (
          <div key={video.file} className={`${styles.player} ${styles[video.shape]}`}>
            <div className={styles.playerBar}>
              <span>{video.title}</span>
              <button type="button" onClick={close}>Close</button>
            </div>
            <video src={`/work/${video.file}.mp4`} poster={`/work/${video.file}.webp`} controls autoPlay playsInline />
          </div>
        )}
      </dialog>
    </section>
  )
}
