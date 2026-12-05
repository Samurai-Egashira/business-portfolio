import styles from './SectionHeading.module.css'

/**
 * セクション見出し
 * - size: lg（TOP: SP 28px / PC 34px）、md（下層ページ: SP 26px / PC 32px）
 * - note: 見出しに添える補足（PC は見出しの右、スマホは見出しの下に表示）
 */
function SectionHeading({ as: Tag = 'h2', size = 'md', id, note, children }) {
  return (
    <Tag id={id} className={`${styles.heading} ${styles[size]}`}>
      {children}
      {note && <span className={styles.note}>{note}</span>}
    </Tag>
  )
}

export default SectionHeading
