import { Reveal } from './Reveal.jsx'
import styles from './Section.module.css'

/** A page section: optional small kicker, a title, an optional lead paragraph, then its content. */
export function Section({ id, kicker, title, lead, children, className = '' }) {
  return (
    <section id={id} className={`${styles.section} ${className}`}>
      {(kicker || title) && (
        <Reveal as="header" className={styles.header}>
          {kicker && <p className={styles.kicker}>{kicker}</p>}
          {title && <h2 className={styles.title}>{title}</h2>}
          {lead && <p className={styles.lead}>{lead}</p>}
        </Reveal>
      )}
      {children}
    </section>
  )
}
