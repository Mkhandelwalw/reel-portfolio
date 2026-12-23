import styles from './Experience.module.css'

const ROLES = [
  {
    period: 'Now',
    title: 'Creative and video editing manager',
    company: 'TheBrandsky',
    text: 'I handle the complete content process for foreign influencers: idea, script, pre-production, AI video generation, editing, revisions and final submission.',
  },
  {
    period: 'From February 2026',
    title: 'Junior video editor',
    company: 'TheBrandsky',
    text: 'Joined the early-stage startup as an editor, then took on scripting, AI-assisted video, pre-production and post-production until I owned most of the workflow.',
  },
  {
    period: 'July to December 2025',
    title: 'Freelance video editor',
    company: 'Independent client work',
    text: 'Learned the craft on real client projects: editing styles, storytelling, pacing, motion, and how to turn raw footage into something people keep watching.',
  },
]

export default function Experience() {
  return (
    <section id="experience" className={styles.section}>
      <div className="wrap">
        <h2 className="section-title">From freelance editor to running the pipeline</h2>
        <ol className={styles.list}>
          {ROLES.map((r) => (
            <li key={r.title} className={styles.role}>
              <p className={styles.period}>{r.period}</p>
              <div>
                <h3 className={styles.title}>{r.title}</h3>
                <p className={styles.company}>{r.company}</p>
              </div>
              <p className={styles.text}>{r.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
