import { Plus } from 'lucide-react'
import { FAQ } from '../constants/content.js'
import { Reveal } from '../components/Reveal.jsx'
import { Section } from '../components/Section.jsx'
import styles from './Faq.module.css'

export function Faq() {
  return (
    <Section id="faq" kicker="FAQ" title="Questions, answered." className={styles.section}>
      <Reveal className={styles.list}>
        {FAQ.map(({ q, a }) => (
          <details key={q} className={styles.item}>
            <summary>{q}<Plus size={18} className={styles.toggle} aria-hidden /></summary>
            <p>{a}</p>
          </details>
        ))}
      </Reveal>
    </Section>
  )
}
