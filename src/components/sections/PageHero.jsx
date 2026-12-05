import Container from '../ui/Container'
import styles from './PageHero.module.css'

/**
 * 下層ページのタイトル帯（写真＋濃紺グラデーション）
 * - image: 背景写真の URL
 * - leadAlign: スマホ表示での説明文の揃え（center / start）
 */
function PageHero({ title, lead, image, leadAlign = 'center' }) {
  return (
    <section className={styles.hero}>
      <div className={styles.background} aria-hidden="true">
        <img src={image} alt="" className={styles.image} />
      </div>
      <Container className={styles.inner}>
        <div className={styles.copy}>
          <h1 className={styles.title}>{title}</h1>
          {lead && (
            <p className={leadAlign === 'start' ? `${styles.lead} ${styles.leadStart}` : styles.lead}>
              {lead}
            </p>
          )}
        </div>
      </Container>
    </section>
  )
}

export default PageHero
