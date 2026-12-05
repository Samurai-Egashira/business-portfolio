import Container from '../ui/Container'
import Logo from './Logo'
import styles from './Footer.module.css'

function Footer() {
  return (
    <footer className={styles.footer}>
      <Container className={styles.inner}>
        <Logo />
        <small className={styles.copyright}>
          copyright (c) Yuki Sakaki, All rights reserved.
        </small>
      </Container>
    </footer>
  )
}

export default Footer
