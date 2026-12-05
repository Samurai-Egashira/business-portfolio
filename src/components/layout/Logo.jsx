import { Link } from 'react-router-dom'
import logoUrl from '../../assets/logo.svg'
import styles from './Logo.module.css'

function Logo() {
  return (
    <Link to="/" className={styles.logo}>
      <img src={logoUrl} alt="" width="33" height="32" className={styles.mark} />
      <span className={styles.name}>Yuki Sakaki</span>
    </Link>
  )
}

export default Logo
