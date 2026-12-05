import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// HashRouter はページ遷移時にスクロール位置を戻さないため、遷移ごとに先頭へ戻す
function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

export default ScrollToTop
