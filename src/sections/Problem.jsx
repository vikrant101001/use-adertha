import { NAME_STORY, PROBLEM } from '../constants/content.js'
import { Reveal } from '../components/Reveal.jsx'
import { Section } from '../components/Section.jsx'
import styles from './Problem.module.css'

export function Problem() {
  const { stat } = PROBLEM
  return (
    <Section id="why" kicker={PROBLEM.kicker} title={PROBLEM.title} lead={PROBLEM.lead}>
      <div className={styles.grid}>
        {PROBLEM.pains.map((pain, i) => (
          <Reveal key={pain.title} className={styles.pain} delay={i * 90}>
            <span className={styles.index}>0{i + 1}</span>
            <h3>{pain.title}</h3>
            <p>{pain.text}</p>
          </Reveal>
        ))}
      </div>

      <Reveal className={styles.stat}>
        <p className={styles.statValue}>{stat.value}</p>
        <div>
          <p className={styles.statText}>{stat.text}</p>
          <a className={styles.statSource} href={stat.url} target="_blank" rel="noreferrer">{stat.source}</a>
        </div>
      </Reveal>

      <Reveal className={styles.story}>
        <p className={styles.word}>{NAME_STORY.word} <span className={styles.phonetic}>{NAME_STORY.phonetic}</span></p>
        <p className={styles.meaning}>{NAME_STORY.meaning}</p>
        <p className={styles.storyText}>{NAME_STORY.text}</p>
      </Reveal>
    </Section>
  )
}
