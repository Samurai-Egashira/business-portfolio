import { useEffect, useRef } from 'react'
import styles from './ScrollReveal.module.css'

/**
 * 画面内に入ったときに1回だけフェードインさせるラッパー
 * - direction: up（下から）、down（上から）、left（左から）、right（右から）、none（その場で）
 * - delay: 表示開始までの遅延（ms）
 * - duration: アニメーション時間（ms）。省略時は --motion-duration-reveal
 */
function ScrollReveal({
  as: Tag = 'div',
  direction = 'up',
  delay = 0,
  duration,
  className,
  style,
  children,
  ...rest
}) {
  const ref = useRef(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    // 表示済みかどうかは DOM の属性で管理し、再レンダリングを起こさない
    const reveal = () => {
      element.dataset.revealed = 'true'
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      reveal()
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          reveal()
          // 1回表示したら監視を解除する
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    observer.observe(element)

    return () => observer.disconnect()
  }, [])

  const revealStyle = {
    ...style,
    '--reveal-delay': `${delay}ms`,
    ...(duration !== undefined && { '--reveal-duration': `${duration}ms` }),
  }

  return (
    <Tag
      ref={ref}
      className={className ? `${styles.reveal} ${className}` : styles.reveal}
      data-reveal={direction}
      style={revealStyle}
      {...rest}
    >
      {children}
    </Tag>
  )
}

export default ScrollReveal
