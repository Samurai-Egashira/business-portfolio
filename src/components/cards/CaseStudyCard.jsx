import styles from './CaseStudyCard.module.css'

/**
 * 実績の支援事例
 * - industry: 業界名
 * - challenge / action / result: 課題・実施内容・結果（result は強調を含められる）
 */
function CaseStudyCard({ industry, title, challenge, action, result }) {
  const columns = [
    { label: '課題', body: challenge },
    { label: '実施内容', body: action },
    { label: '結果', body: result, isResult: true },
  ]

  return (
    <article className={styles.card}>
      <header className={styles.header}>
        <p className={styles.badge}>
          <span className={styles.badgeLabel}>業界</span>
          <span>{industry}</span>
        </p>
        <h3 className={styles.title}>{title}</h3>
      </header>
      <div className={styles.columns}>
        {columns.map((column) => (
          <section
            key={column.label}
            className={column.isResult ? `${styles.column} ${styles.result}` : styles.column}
          >
            <h4 className={styles.label}>{column.label}</h4>
            <p className={styles.body}>{column.body}</p>
          </section>
        ))}
      </div>
    </article>
  )
}

export default CaseStudyCard
