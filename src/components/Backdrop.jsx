// Backdrop.jsx — one fixed background behind every section: colour glows + editing grid
import styles from './Backdrop.module.css'

export default function Backdrop() {
  return (
    <div className={styles.backdrop} aria-hidden="true">
      <div className={`${styles.glow} ${styles.lime}`} />
      <div className={`${styles.glow} ${styles.blue}`} />
      <div className={`${styles.glow} ${styles.pink}`} />
      <div className={styles.grid} />
    </div>
  )
}
