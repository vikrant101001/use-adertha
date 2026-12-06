import { STEPS } from '../constants/content.js'
import { Reveal } from '../components/Reveal.jsx'
import { Section } from '../components/Section.jsx'
import styles from './HowItWorks.module.css'

/** Three steps, connected like the flow they describe: doc, parts, finish line. */
export function HowItWorks() {
  return (
    <Section id="how" kicker="How it works" title="From one document to one shared map."
      lead="A Bora is a project. Adertha lays it out as a flowchart, so the plan and the work are the same picture.">
      <ol className={styles.steps}>
        {STEPS.map(({ icon: Icon, title, text }, i) => (
          <Reveal as="li" key={title} className={styles.step} delay={i * 120}>
            <div className={styles.marker}>
              <span className={styles.icon}><Icon size={20} strokeWidth={1.6} /></span>
              {i < STEPS.length - 1 && <span className={styles.connector} aria-hidden />}
            </div>
            <p className={styles.number}>Step {i + 1}</p>
            <h3>{title}</h3>
            <p className={styles.text}>{text}</p>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}
