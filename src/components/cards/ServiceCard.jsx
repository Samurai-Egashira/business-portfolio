import styles from './ServiceCard.module.css'

// Figma: Local/Service Card
function ServiceCard({ title, body }) {
  return (
    <article className={styles.card}>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.body}>{body}</p>
    </article>
  )
}

export default ServiceCard
