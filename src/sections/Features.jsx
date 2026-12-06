import { FEATURES } from '../constants/content.js'
import { Reveal } from '../components/Reveal.jsx'
import { Section } from '../components/Section.jsx'
import styles from './Features.module.css'

export function Features() {
  return (
    <Section id="features" kicker="Features" title="Small on purpose. Sharp where it matters.">
      <div className={styles.bento}>
        {FEATURES.map(({ icon: Icon, title, text, size, keys, art }, i) => (
          <Reveal key={title} className={`${styles.card} ${size === 'wide' ? styles.wide : ''} ${art ? styles.withArt : ''}`} delay={(i % 3) * 80}>
            <span className={styles.icon}><Icon size={18} strokeWidth={1.7} /></span>
            <h3>{title}</h3>
            <p>{text}</p>
            {keys && <p className={styles.keys}>{keys.map((k) => <kbd key={k}>{k}</kbd>)}</p>}
            {art && <LineageArt />}
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

/** A tiny lit path: design doc -> part -> part, with the spark running down it. */
function LineageArt() {
  return (
    <svg className={styles.art} viewBox="0 0 260 120" aria-hidden>
      <path d="M 130 22 V 58 M 130 58 H 60 M 130 58 H 200" className={styles.artFaint} />
      <path d="M 130 22 V 50 Q 130 58 138 58 H 192 Q 200 58 200 66 V 98" className={styles.artLit} pathLength="100" />
      <path d="M 130 22 V 50 Q 130 58 138 58 H 192 Q 200 58 200 66 V 98" className={styles.artSpark} pathLength="100" />
      <rect x="85" y="6" width="90" height="20" rx="6" className={styles.artDoc} />
      <rect x="20" y="66" width="80" height="20" rx="6" className={styles.artPart} />
      <rect x="160" y="98" width="80" height="20" rx="6" className={styles.artActive} />
    </svg>
  )
}
