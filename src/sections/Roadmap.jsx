import { Check } from 'lucide-react'
import { ROADMAP } from '../constants/content.js'
import { Reveal } from '../components/Reveal.jsx'
import { Section } from '../components/Section.jsx'
import styles from './Roadmap.module.css'

/** Honest about where Adertha is: what works today, and what is coming. */
export function Roadmap() {
  return (
    <Section id="roadmap" kicker="Roadmap" title="Early, honest, and moving."
      lead="Adertha is new. Here is exactly what works today, and where it is going next.">
      <div className={styles.columns}>
        {ROADMAP.map(({ stage, items }, i) => (
          <Reveal key={stage} className={styles.column} data-stage={stage.toLowerCase()} delay={i * 100}>
            <p className={styles.stage}><span className={styles.dot} />{stage}</p>
            <ul>
              {items.map((item) => (
                <li key={item}>
                  {i === 0 ? <Check size={15} className={styles.check} aria-label="Done:" /> : <span className={styles.bullet} aria-hidden />}
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
