import { useEffect, useRef, useState } from 'react'
import styles from './Reveal.module.css'

/** Fades and lifts its children in the first time they scroll into view. `delay` in ms staggers siblings. */
export function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...props }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true)
        observer.disconnect()
      }
    }, { rootMargin: '0px 0px -10% 0px' })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <Tag ref={ref} className={`${styles.reveal} ${className}`} data-visible={visible}
      style={{ transitionDelay: `${delay}ms` }} {...props}>
      {children}
    </Tag>
  )
}
