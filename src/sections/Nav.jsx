import { useEffect, useState } from 'react'
import { NAV_LINKS, SITE } from '../constants/site.js'
import { DownloadButton } from '../components/DownloadButton.jsx'
import styles from './Nav.module.css'

/** Sticky top bar: wordmark, section links, and the download button. Gains a backdrop once you scroll. */
export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={styles.nav} data-scrolled={scrolled}>
      <div className={styles.inner}>
        <a href="#top" className={styles.wordmark} aria-label={`${SITE.name}, back to top`}>{SITE.name}</a>
        <nav className={styles.links} aria-label="Sections">
          {NAV_LINKS.map(({ href, label }) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <DownloadButton size="sm" />
      </div>
    </header>
  )
}
