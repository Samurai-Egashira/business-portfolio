import Container from './Container'
import styles from './Section.module.css'

const PC_SPACING = { lg: styles.pcLg, md: styles.pcMd }
const SP_SPACING = { md: styles.spMd, sm: styles.spSm }

/**
 * ページ内のセクション
 * - tone: 背景色（surface: 白 / background: グレー）
 * - spacing: PC の上下余白（lg: 64px / md: 48px）
 * - spacingSp: スマホの上下余白（md: 48px / sm: 32px）
 * - className: 内側の Container に付与するクラス
 */
function Section({ tone = 'surface', spacing = 'lg', spacingSp = 'md', className, children, ...rest }) {
  return (
    <section
      className={`${styles.section} ${styles[tone]} ${SP_SPACING[spacingSp]} ${PC_SPACING[spacing]}`}
      {...rest}
    >
      <Container className={className}>{children}</Container>
    </section>
  )
}

export default Section
