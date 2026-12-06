import { CLOSING } from '../constants/content.js'
import { PLATFORMS } from '../constants/site.js'
import { Reveal } from '../components/Reveal.jsx'
import styles from './Closing.module.css'

/** Last call to action: every platform, side by side. */
export function Closing() {
  return (
    <section className={styles.closing} id="download">
      <Reveal className={styles.panel}>
        <div className={styles.glow} aria-hidden />
        <h2 className={styles.title}>{CLOSING.title}</h2>
        <p className={styles.text}>{CLOSING.text}</p>
        <div className={styles.platforms}>
          {PLATFORMS.map((p) => (
            <a key={p.id} href={p.url} className={styles.platform} download>
              <span className={styles.platformName}>{p.label}</span>
              <span className={styles.platformDetail}>{p.detail}</span>
            </a>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
