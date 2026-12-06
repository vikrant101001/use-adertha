import { PLATFORMS } from '../constants/site.js'

/** The visitor's OS, best guess from the browser; falls back to Windows (most visitors). */
export function detectPlatform() {
  const ua = navigator.userAgent
  const id = /Mac/.test(ua) && !/iPhone|iPad/.test(ua) ? 'mac' : /Linux|X11/.test(ua) && !/Android/.test(ua) ? 'linux' : 'windows'
  return PLATFORMS.find((p) => p.id === id)
}

/** True on phones and tablets, where there is nothing to install. */
export const isMobile = () => /Android|iPhone|iPad|Mobile/.test(navigator.userAgent)
