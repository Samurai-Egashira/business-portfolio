import ScrollReveal from '../motion/ScrollReveal'
import { STAGGER_MS } from '../../constants/motion'
import styles from './Timeline.module.css'

// 経歴の年表（画面内に入ると左から順に表示する）
function Timeline({ items }) {
  return (
    <ol className={styles.list}>
      {items.map((item, index) => (
        <ScrollReveal
          key={item.year}
          as="li"
          direction="left"
          delay={STAGGER_MS * index}
          className={styles.item}
        >
          <span className={styles.year}>{item.year}</span>
          <p className={styles.text}>{item.text}</p>
        </ScrollReveal>
      ))}
    </ol>
  )
}

export default Timeline
