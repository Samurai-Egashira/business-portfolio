import styles from './FeatureCard.module.css'

/**
 * 事業内容の「対応できること」の項目
 * - tone: 背景色。セクション背景と反転させる（background: グレー / surface: 白）
 */
function FeatureCard({ title, body, tone = 'background' }) {
  return (
    <article className={`${styles.card} ${styles[tone]}`}>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.body}>{body}</p>
    </article>
  )
}

export default FeatureCard
