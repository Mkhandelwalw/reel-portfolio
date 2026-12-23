import styles from './Skills.module.css'

const SKILLS = [
  'Motion graphics',
  'Short-form editing',
  'AI-assisted video',
  'Motion typography',
  'Social video optimisation',
]

const PremiereIcon = (
  <svg viewBox="0 0 50 50" aria-hidden="true">
    <rect width="50" height="50" rx="10" fill="#00005B" />
    <text x="25" y="34" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="25" fill="#9999FF">Pr</text>
  </svg>
)
const DreaminaIcon = (
  <svg viewBox="0 0 50 50" aria-hidden="true">
    <rect width="50" height="50" rx="10" fill="#041810" />
    <path d="M25 12L28 22L38 25L28 28L25 38L22 28L12 25L22 22L25 12Z" fill="#30d158" />
  </svg>
)

const TOOLS = [
  { name: 'Adobe Premiere Pro', use: 'Long-form, commercial and timeline cuts', icon: PremiereIcon },
  { name: 'CapCut PC', use: 'Fast social edits, captions and keyframes', logo: '/logos/capcut-icon.webp' },
  { name: 'Higgsfield AI', use: 'Camera motion and realistic characters', logo: '/logos/Higgsfield AI Logo - Colored - zonalogo.com.svg' },
  { name: 'Arcads AI', use: 'AI actors for video ads and hooks', logo: '/logos/images.png' },
  { name: 'InVideo AI', use: 'Prompt-to-video, narration and assembly', logo: '/logos/logo_black_in_02bf7cb665.webp', light: true },
  { name: 'Dreamina AI', use: 'AI images and video assets', icon: DreaminaIcon },
]

export default function Skills() {
  return (
    <section id="skills">
      <div className={`wrap ${styles.inner}`}>
        <div>
          <h2 className={styles.heading}>What I do</h2>
          <ul className={styles.skills}>
            {SKILLS.map((s) => <li key={s}>{s}</li>)}
          </ul>
        </div>
        <div>
          <h2 className={styles.heading}>What I use</h2>
          <ul className={styles.tools}>
            {TOOLS.map((t) => (
              <li key={t.name}>
                <span className={`${styles.logo} ${t.light ? styles.light : ''}`}>
                  {t.icon ?? <img src={t.logo} alt="" loading="lazy" />}
                </span>
                <span>
                  <span className={styles.name}>{t.name}</span>
                  <span className={styles.use}>{t.use}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
