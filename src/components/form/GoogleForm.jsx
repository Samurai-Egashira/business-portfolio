import { GOOGLE_FORM_EMBED_URL } from '../../constants/googleForm'
import styles from './GoogleForm.module.css'

/**
 * Google フォームの埋め込み
 * フォームの中身は別ドメインのため高さを自動取得できない。
 * 表示幅ごとのフォームの高さに合わせて CSS で指定している。
 */
function GoogleForm({ src = GOOGLE_FORM_EMBED_URL, title = 'お問い合わせフォーム', className }) {
  return (
    <iframe
      src={src}
      title={title}
      className={className ? `${styles.frame} ${className}` : styles.frame}
    >
      読み込んでいます…
    </iframe>
  )
}

export default GoogleForm
