import { scrollToTarget } from '../hooks/useLenis'
import styles from './Hero.module.css'

const go = (id) => (e) => { e.preventDefault(); scrollToTarget(id) }

export default function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      <div className={`wrap ${styles.inner}`}>
        <div className={styles.text}>
          <p className={styles.role}>AI video specialist and creative manager</p>
          <h1 className={styles.name}>Mayank <br />Khandelwal</h1>
          <p className={styles.bio}>
            I edit short-form reels and AI-generated video for creators and brands,
            and run the whole job from first idea and script to final export.
          </p>
          <div className={styles.ctas}>
            <a href="#projects" className={styles.primary} onClick={go('projects')}>
              <svg width="14" height="16" viewBox="0 0 14 16" aria-hidden="true"><path d="M0 0v16l14-8z" fill="currentColor" /></svg>
              Watch my work
            </a>
            <a href="#contact" className={styles.secondary} onClick={go('contact')}>Get in touch</a>
          </div>
        </div>

        <figure className={styles.photo}>
          <img src="/mayank.webp" alt="Mayank Khandelwal" fetchpriority="high" />
          <figcaption>
            <span>200+ videos delivered</span>
            <span className={styles.available}>Available for projects</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
