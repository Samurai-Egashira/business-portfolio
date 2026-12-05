import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import Container from '../ui/Container'
import Logo from './Logo'
import menuIconUrl from '../../assets/icon-menu.svg'
import styles from './Header.module.css'

const NAV_ITEMS = [
  { to: '/services', label: '事業内容' },
  { to: '/works', label: '実績' },
  { to: '/about', label: '自己紹介' },
  { to: '/contact', label: 'お問い合わせ' },
]

const navLinkClass = ({ isActive }) => (isActive ? `${styles.link} ${styles.active}` : styles.link)

function Header() {
  const { pathname } = useLocation()
  // メニューを開いたときのパスを保持し、ページが変わったら自動的に閉じた扱いにする
  const [openedPath, setOpenedPath] = useState(null)
  const isMenuOpen = openedPath === pathname

  const closeMenu = () => setOpenedPath(null)
  const toggleMenu = () => setOpenedPath(isMenuOpen ? null : pathname)

  useEffect(() => {
    if (!isMenuOpen) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setOpenedPath(null)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isMenuOpen])

  return (
    <header className={styles.header}>
      <Container className={styles.inner}>
        <Logo />

        <nav className={styles.desktopNav} aria-label="メインメニュー">
          <ul className={styles.desktopList}>
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} className={navLinkClass}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className={styles.menuButton}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          aria-label={isMenuOpen ? 'メニューを閉じる' : 'メニューを開く'}
          onClick={toggleMenu}
        >
          <img src={menuIconUrl} alt="" width="24" height="24" />
        </button>
      </Container>

      <nav
        id="mobile-menu"
        className={styles.mobileNav}
        aria-label="メインメニュー"
        hidden={!isMenuOpen}
      >
        <Container>
          <ul className={styles.mobileList}>
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} className={navLinkClass} onClick={closeMenu}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </Container>
      </nav>
    </header>
  )
}

export default Header
