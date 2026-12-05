import styles from './StrengthCard.module.css'

// Figma: Local/Strength Card
function StrengthCard({ title, body }) {
  return (
    <article className={styles.card}>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.body}>{body}</p>
    </article>
  )
}

export default StrengthCard
