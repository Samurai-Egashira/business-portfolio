import styles from './MetricCard.module.css'

// 実績の数字サマリー（例: 12社 / 支援企業数）
function MetricCard({ value, unit, label }) {
  return (
    <div className={styles.card}>
      <p className={styles.value}>
        {value}
        <span className={styles.unit}>{unit}</span>
      </p>
      <p className={styles.label}>{label}</p>
    </div>
  )
}

export default MetricCard
