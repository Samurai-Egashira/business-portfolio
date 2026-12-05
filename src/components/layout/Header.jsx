import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import Container from '../ui/Container'
import Logo from './Logo'
import styles from './Header.module.css'

// end: 下層ページでは TOP を現在地にしない（パスの完全一致のみ）
const NAV_ITEMS = [
  { to: '/', label: 'TOP', end: true },
  { to: '/services', label: '事業内容' },
  { to: '/works', label: '実績' },
  { to: '/about', label: '自己紹介' },
  { to: '/contact', label: 'お問い合わせ' },
]

const navLinkClass = ({ isActive }) => (isActive ? `${styles.link} ${styles.active}` : styles.link)

function Header() {
  const { pathname } = useLocation()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [prevPathname, setPrevPathname] = useState(pathname)

  // ページが変わったら（リンク・ブラウザの戻る/進むを含む）メニューを閉じる
  if (pathname !== prevPathname) {
    setPrevPathname(pathname)
    setIsMenuOpen(false)
  }

  const closeMenu = () => setIsMenuOpen(false)
  const toggleMenu = () => setIsMenuOpen((open) => !open)

  useEffect(() => {
    if (!isMenuOpen) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsMenuOpen(false)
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
                <NavLink to={item.to} end={item.end} className={navLinkClass}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className={isMenuOpen ? `${styles.menuButton} ${styles.open}` : styles.menuButton}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          aria-label={isMenuOpen ? 'メニューを閉じる' : 'メニューを開く'}
          onClick={toggleMenu}
        >
          {/* 3本線 ⇔ × に変形するアイコン（Figma の icon/menu と同じ寸法） */}
          <span className={styles.menuIcon} aria-hidden="true">
            <span className={styles.menuBar} />
            <span className={styles.menuBar} />
            <span className={styles.menuBar} />
          </span>
        </button>
      </Container>

      {/* パネルがヘッダーの裏から下りてくるように見せるための枠 */}
      <div className={styles.mobileMenu}>
        <nav
          id="mobile-menu"
          className={isMenuOpen ? `${styles.mobileNav} ${styles.open}` : styles.mobileNav}
          aria-label="メインメニュー"
          // 閉じている間はクリック・Tab キーで操作できないようにする
          inert={!isMenuOpen}
        >
          <Container>
            <ul className={styles.mobileList}>
              {NAV_ITEMS.map((item, index) => (
                <li key={item.to} className={styles.mobileItem} style={{ '--item-index': index }}>
                  <NavLink to={item.to} end={item.end} className={navLinkClass} onClick={closeMenu}>
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </Container>
        </nav>
      </div>
    </header>
  )
}

export default Header
