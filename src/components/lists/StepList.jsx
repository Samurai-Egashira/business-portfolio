import ScrollReveal from '../motion/ScrollReveal'
import { STAGGER_MS } from '../../constants/motion'
import styles from './StepList.module.css'

/**
 * 支援の進め方（相談 → 提案 → 開始）
 * ステップ間の矢印は CSS で描画する（PC: →、スマホ: ↓）
 * 画面内に入ると左から順に表示する
 */
function StepList({ steps }) {
  return (
    <ol className={styles.list}>
      {steps.map((step, index) => (
        <ScrollReveal
          key={step.title}
          as="li"
          direction="left"
          delay={STAGGER_MS * index}
          className={styles.item}
        >
          <h3 className={styles.title}>{step.title}</h3>
          <p className={styles.body}>{step.body}</p>
        </ScrollReveal>
      ))}
    </ol>
  )
}

export default StepList
