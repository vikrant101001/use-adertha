// Site-wide settings: name, links, downloads. Page copy lives in content.js.

export const SITE = {
  name: 'Adertha',
  meaning: 'Sindarin for “to reunite”',
  version: 'v0.1',
  repoUrl: 'https://github.com/vikrant101001/adertha-client',
  releasesUrl: 'https://github.com/vikrant101001/adertha-client/releases',
}

// Installers are attached to adertha-client GitHub Releases with fixed names,
// so "latest/download/<file>" always points at the newest version.
const DOWNLOAD_BASE = `${SITE.releasesUrl}/latest/download/`

export const PLATFORMS = [
  { id: 'windows', label: 'Windows', detail: 'Windows 10 and 11', file: 'Adertha-Setup.exe' },
  { id: 'mac', label: 'macOS', detail: 'Apple Silicon', file: 'Adertha.dmg' },
  { id: 'linux', label: 'Linux', detail: 'AppImage', file: 'Adertha.AppImage' },
].map((p) => ({ ...p, url: DOWNLOAD_BASE + p.file }))

export const NAV_LINKS = [
  { href: '#why', label: 'Why' },
  { href: '#how', label: 'How it works' },
  { href: '#features', label: 'Features' },
  { href: '#roadmap', label: 'Roadmap' },
  { href: '#faq', label: 'FAQ' },
]
