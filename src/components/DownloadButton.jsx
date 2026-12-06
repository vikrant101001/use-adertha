import { useState } from 'react'
import { Download } from 'lucide-react'
import { detectPlatform } from '../lib/platform.js'
import styles from './DownloadButton.module.css'

/** The primary action everywhere on the page: download for the visitor's OS. size: 'lg' | 'sm' */
export function DownloadButton({ size = 'lg', platform: forced }) {
  const [platform] = useState(() => forced ?? detectPlatform())
  return (
    <a className={`${styles.button} ${styles[size]}`} href={platform.url} download>
      <Download size={size === 'lg' ? 18 : 15} strokeWidth={2} aria-hidden />
      {size === 'lg' ? `Download for ${platform.label}` : 'Download'}
    </a>
  )
}
