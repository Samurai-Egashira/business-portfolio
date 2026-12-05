import Container from './Container'
import styles from './Section.module.css'

/**
 * ページ内のセクション
 * - tone: 背景色（surface: 白 / background: グレー）
 * - spacing: 上下余白（default: SP 48px・PC 64px / compact: 48px）
 * - className: 内側の Container に付与するクラス
 */
function Section({ tone = 'surface', spacing = 'default', className, children, ...rest }) {
  return (
    <section className={`${styles.section} ${styles[tone]} ${styles[spacing]}`} {...rest}>
      <Container className={className}>{children}</Container>
    </section>
  )
}

export default Section
