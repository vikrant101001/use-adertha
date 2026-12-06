import { useEffect, useState } from 'react'
import { ChevronRight, FileText, Flag, GitMerge, Rocket, Settings } from 'lucide-react'
import styles from './HeroDemo.module.css'

// A faithful, self-contained miniature of the Bora page in the app: the design doc at the root,
// parts below it (with a merge), and the finish line. It builds itself, then tours each part's
// path back to the design doc. Hovering a part takes over the tour.

const W = 168 // part width
const H = 46 // part height
const DOC = { id: 'doc', x: 250, y: 24, w: 300, h: 80 }
const PARTS = [
  { id: 'web', name: 'Web app', x: 46, y: 168, parents: ['doc'], step: 1 },
  { id: 'api', name: 'Payments API', x: 316, y: 168, parents: ['doc'], step: 2 },
  { id: 'mobile', name: 'Mobile app', x: 586, y: 168, parents: ['doc'], step: 3 },
  { id: 'checkout', name: 'Checkout flow', x: 181, y: 286, parents: ['web', 'api'], step: 4 },
  { id: 'receipts', name: 'Push receipts', x: 586, y: 286, parents: ['mobile'], step: 5 },
]
const TOUR = ['checkout', 'receipts', 'api', null]
const TOUR_MS = 2600
const STEP_MS = 260 // build-up: delay between each part appearing

const byId = Object.fromEntries([DOC, ...PARTS].map((n) => [n.id, n]))
const width = (n) => n.w ?? W
const height = (n) => n.h ?? H

/** Everything above a part, up to the design doc. */
function lineageOf(id) {
  const seen = new Set(id ? [id] : [])
  const stack = id ? [id] : []
  while (stack.length) {
    for (const p of byId[stack.pop()].parents ?? []) {
      if (!seen.has(p)) { seen.add(p); stack.push(p) }
    }
  }
  return seen
}

/** Same rounded elbow the app draws: drop, turn just above the target, run across, drop. */
function elbow(from, to) {
  const x0 = from.x + width(from) / 2
  const y0 = from.y + height(from)
  const x1 = to.x + W / 2
  const y1 = to.y
  const bend = y1 - 30
  const r = Math.min(10, Math.abs(x1 - x0) / 2)
  if (Math.abs(x1 - x0) < 1) return `M ${x0} ${y0} V ${y1}`
  const dir = Math.sign(x1 - x0)
  return `M ${x0} ${y0} V ${bend - r} Q ${x0} ${bend} ${x0 + dir * r} ${bend} H ${x1 - dir * r} Q ${x1} ${bend} ${x1} ${bend + r} V ${y1}`
}

const EDGES = PARTS.flatMap((p) => p.parents.map((parent) => ({ id: `${parent}>${p.id}`, from: byId[parent], to: p })))

export function HeroDemo() {
  const [tour, setTour] = useState(0)
  const [hovered, setHovered] = useState(null)

  useEffect(() => {
    if (hovered) return
    const timer = setInterval(() => setTour((t) => (t + 1) % TOUR.length), TOUR_MS)
    return () => clearInterval(timer)
  }, [hovered])

  const active = hovered ?? TOUR[tour]
  const lineage = lineageOf(active)
  const focusing = lineage.size > 0

  return (
    <figure className={styles.window} aria-label="A preview of a Bora in Adertha: the design doc at the top, parts branching below it, and the finish line">
      <div className={styles.titlebar} aria-hidden>
        <span className={styles.brand}>Adertha</span>
        <ChevronRight size={12} className={styles.sep} />
        <span>Boras</span>
        <ChevronRight size={12} className={styles.sep} />
        <span className={styles.current}>Checkout revamp</span>
        <span className={styles.spacer} />
        <span className={styles.online} />
        <span className={styles.settings}><Settings size={12} /> Settings</span>
      </div>

      <svg className={styles.canvas} viewBox="0 0 800 452" data-focusing={focusing} role="img"
        aria-label="Design doc: Checkout revamp. Parts: Web app, Payments API and Mobile app. Web app and Payments API merge into Checkout flow. Mobile app leads to Push receipts. Finish line: MVP, then Shipped.">
        <defs>
          <marker id="demo-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" markerUnits="userSpaceOnUse" orient="auto">
            <path d="M 0 0.5 L 7.5 4 L 0 7.5 z" className={styles.arrow} />
          </marker>
          <marker id="demo-arrow-lit" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" markerUnits="userSpaceOnUse" orient="auto">
            <path d="M 0 0.5 L 7.5 4 L 0 7.5 z" className={styles.arrowLit} />
          </marker>
          <radialGradient id="demo-doc-glow" cx="50%" cy="0%" r="90%">
            <stop offset="0%" className={styles.glowStop} />
            <stop offset="100%" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Wires */}
        {EDGES.map(({ id, from, to }) => {
          const lit = lineage.has(from.id) && lineage.has(to.id)
          const d = elbow(from, to)
          return (
            <g key={id} className={`${styles.edge} ${lit ? styles.lit : ''}`} style={{ '--d': `${to.step * STEP_MS + 120}ms` }}>
              <path d={d} pathLength="100" className={styles.wire} markerEnd={`url(#${lit ? 'demo-arrow-lit' : 'demo-arrow'})`} />
              <path d={d} pathLength="100" className={styles.spark} />
            </g>
          )
        })}

        {/* Design doc */}
        <g className={`${styles.appear} ${styles.doc}`} style={{ '--d': '0ms' }}>
          <rect x={DOC.x} y={DOC.y} width={DOC.w} height={DOC.h} rx="14" className={styles.docBox} />
          <rect x={DOC.x} y={DOC.y} width={DOC.w} height={DOC.h} rx="14" fill="url(#demo-doc-glow)" />
          <rect x={DOC.x + 18} y={DOC.y + 18} width="44" height="44" rx="10" className={styles.docIcon} />
          <FileText x={DOC.x + 31} y={DOC.y + 31} size={18} className={styles.icon} />
          <text x={DOC.x + 78} y={DOC.y + 36} className={styles.docLabel}>DESIGN DOC</text>
          <text x={DOC.x + 78} y={DOC.y + 58} className={styles.docTitle}>Checkout revamp: spec</text>
        </g>

        {/* Parts */}
        {PARTS.map((part) => {
          const isActive = part.id === active
          const dim = focusing && !lineage.has(part.id)
          const merge = part.parents.length > 1
          return (
            <g key={part.id} className={`${styles.appear} ${styles.part}`} data-active={isActive} data-dim={dim}
              style={{ '--d': `${part.step * STEP_MS + 260}ms` }}
              onPointerEnter={() => setHovered(part.id)} onPointerLeave={() => setHovered(null)}>
              <rect x={part.x} y={part.y} width={W} height={H} rx="10" className={styles.partBox} />
              <circle cx={part.x + 22} cy={part.y + H / 2} r="3" className={styles.dot} />
              <text x={part.x + 34} y={part.y + H / 2 + 5} className={styles.partName}>{part.name}</text>
              {merge && (
                <g>
                  <circle cx={part.x + W} cy={part.y} r="10" className={styles.mergeBadge} />
                  <GitMerge x={part.x + W - 6} y={part.y - 6} size={12} className={styles.icon} />
                </g>
              )}
              {isActive && (
                <g className={styles.addBelow}>
                  <circle cx={part.x + W / 2} cy={part.y + H} r="5" className={styles.port} />
                  <line x1={part.x + W / 2} y1={part.y + H + 5} x2={part.x + W / 2} y2={part.y + H + 14} className={styles.stub} />
                  <rect x={part.x + W / 2 - 42} y={part.y + H + 14} width="84" height="20" rx="10" className={styles.pill} />
                  <text x={part.x + W / 2} y={part.y + H + 28} className={styles.pillText}>+ Add below</text>
                </g>
              )}
            </g>
          )
        })}

        {/* Finish line: where all of it is headed */}
        <g className={styles.appear} style={{ '--d': `${6 * STEP_MS + 300}ms` }}>
          <line x1="90" y1="384" x2="330" y2="384" className={styles.horizon} />
          <line x1="470" y1="384" x2="710" y2="384" className={styles.horizon} />
          <text x="400" y="388" className={styles.horizonText}>FINISH LINE</text>
          <rect x="232" y="404" width="160" height="38" rx="19" className={styles.milestone} />
          <Flag x={248} y={416} size={14} className={styles.icon} />
          <text x="272" y="428" className={styles.milestoneText}>MVP</text>
          <text x="400" y="428" className={styles.then}>›</text>
          <rect x="410" y="404" width="160" height="38" rx="19" className={`${styles.milestone} ${styles.future}`} />
          <Rocket x={426} y={416} size={14} className={styles.icon} />
          <text x="450" y="428" className={styles.milestoneText}>Shipped</text>
        </g>
      </svg>
    </figure>
  )
}
