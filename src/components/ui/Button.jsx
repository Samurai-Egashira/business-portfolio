import { Link } from 'react-router-dom'
import styles from './Button.module.css'

/**
 * Figma: Local/Button Primary
 * - to を渡すとページ遷移用の Link、渡さないと button になる
 * - size: md（高さ50px）、lg（高さ52px）、sm（高さ48px）
 */
function Button({ to, size = 'md', className, children, type = 'button', ...rest }) {
  const classNames = [styles.button, styles[size], className].filter(Boolean).join(' ')

  if (to) {
    return (
      <Link to={to} className={classNames} {...rest}>
        {children}
      </Link>
    )
  }

  return (
    <button type={type} className={classNames} {...rest}>
      {children}
    </button>
  )
}

export default Button
