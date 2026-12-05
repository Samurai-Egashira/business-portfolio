import ScrollReveal from '../motion/ScrollReveal'
import { STAGGER_MS } from '../../constants/motion'
import styles from './ChipList.module.css'

// 保有資格などのラベル一覧（画面内に入ると左から順に表示する）
function ChipList({ items }) {
  return (
    <ul className={styles.list}>
      {items.map((item, index) => (
        <ScrollReveal
          key={item}
          as="li"
          direction="left"
          delay={STAGGER_MS * index}
          className={styles.chip}
        >
          {item}
        </ScrollReveal>
      ))}
    </ul>
  )
}

export default ChipList
