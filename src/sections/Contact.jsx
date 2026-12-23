import DepthText from '../components/DepthText'
import styles from './Contact.module.css'

const EMAIL = 'mkhandelwalw@gmail.com'
const LINKS = [
  { label: 'WhatsApp',  handle: '+91 70578 71895',    href: 'https://wa.me/917057871895' },
  { label: 'Instagram', handle: '@mk_visuals19',      href: 'https://instagram.com/mk_visuals19' },
  { label: 'LinkedIn',  handle: 'Mayank Khandelwal',  href: 'https://www.linkedin.com/in/mayank-khandelwal-319bb7372' },
]

export default function Contact() {
  return (
    <section id="contact" className={styles.section}>
      <div className="wrap">
        <h2>
          <DepthText
            text="Let's create"
            layers={18}
            depth={2.6}
            faceColor="#f1f1ec"
            depthColor="#e8ff47"
            fontSize="clamp(4rem, 15vw, 13rem)"
            fontWeight={400}
            shadow={false}
          />
        </h2>
        <p className={styles.sub}>
          Open to freelance projects, brand collaborations and full-time roles.
        </p>
        <a className={styles.email} href={`mailto:${EMAIL}`}>{EMAIL}</a>

        <ul className={styles.links}>
          {LINKS.map((l) => (
            <li key={l.label}>
              <a href={l.href} target="_blank" rel="noopener noreferrer">
                <span className={styles.label}>{l.label}</span>
                <span className={styles.handle}>{l.handle}</span>
              </a>
            </li>
          ))}
        </ul>

        <p className={styles.credit}>© {new Date().getFullYear()} Mayank Khandelwal</p>
      </div>
    </section>
  )
}
