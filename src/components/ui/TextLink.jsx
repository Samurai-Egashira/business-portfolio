import { Link } from 'react-router-dom'
import styles from './TextLink.module.css'

function TextLink({ to, children }) {
  return (
    <Link to={to} className={styles.link}>
      {children}
    </Link>
  )
}

export default TextLink
