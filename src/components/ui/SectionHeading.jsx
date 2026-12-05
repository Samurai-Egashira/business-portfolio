import styles from './SectionHeading.module.css'

/**
 * セクション見出し
 * - size: lg（TOP: SP 28px / PC 34px）、md（下層ページ: SP 26px / PC 32px）
 */
function SectionHeading({ as: Tag = 'h2', size = 'md', id, children }) {
  return (
    <Tag id={id} className={`${styles.heading} ${styles[size]}`}>
      {children}
    </Tag>
  )
}

export default SectionHeading
