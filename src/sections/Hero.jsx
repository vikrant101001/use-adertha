import { ArrowDown } from 'lucide-react'
import { HERO } from '../constants/content.js'
import { PLATFORMS } from '../constants/site.js'
import { DownloadButton } from '../components/DownloadButton.jsx'
import { HeroDemo } from '../components/HeroDemo.jsx'
import { isMobile } from '../lib/platform.js'
import styles from './Hero.module.css'

export function Hero() {
  const mobile = isMobile()
  return (
    <section id="top" className={styles.hero}>
      <div className={styles.aurora} aria-hidden />
      <div className={styles.copy}>
        <p className={styles.eyebrow}><span className={styles.pulse} aria-hidden />{HERO.eyebrow}</p>
        <h1 className={styles.title}>
          {HERO.title.map((line, i) => <span key={line} className={styles.line} style={{ animationDelay: `${120 + i * 120}ms` }}>{line}</span>)}
        </h1>
        <p className={styles.subtitle}>{HERO.subtitle}</p>
        <div className={styles.actions}>
          {mobile
            ? <p className={styles.mobileNote}>Adertha is a desktop app. Open this page on your computer to download it.</p>
            : <DownloadButton />}
          <a href="#how" className={styles.secondary}>{HERO.secondary} <ArrowDown size={15} aria-hidden /></a>
        </div>
        <p className={styles.note}>
          {HERO.note}{' '}
          <span className={styles.platforms}>
            Available for {PLATFORMS.map((p, i) => (
              <span key={p.id}>{i > 0 && (i === PLATFORMS.length - 1 ? ' and ' : ', ')}<a href={p.url}>{p.label}</a></span>
            ))}.
          </span>
        </p>
      </div>
      <div className={styles.demo}>
        <HeroDemo />
        <p className={styles.caption}>A real Bora, drawn the way Adertha draws it. Hover a part.</p>
      </div>
    </section>
  )
}
