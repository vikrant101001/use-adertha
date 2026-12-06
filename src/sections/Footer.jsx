import { FOOTER } from '../constants/content.js'
import { NAV_LINKS, SITE } from '../constants/site.js'
import styles from './Footer.module.css'

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div>
          <p className={styles.wordmark}>{SITE.name}</p>
          <p className={styles.tagline}>{FOOTER.tagline}</p>
        </div>
        <nav className={styles.links} aria-label="Footer">
          {NAV_LINKS.map(({ href, label }) => <a key={href} href={href}>{label}</a>)}
          <a href={SITE.releasesUrl}>Releases</a>
        </nav>
      </div>
      <div className={styles.bottom}>
        <span>{SITE.name} {SITE.version} · {SITE.meaning}</span>
        <span>{FOOTER.built}</span>
      </div>
    </footer>
  )
}
