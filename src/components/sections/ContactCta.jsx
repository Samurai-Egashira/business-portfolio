import Button from '../ui/Button'
import Container from '../ui/Container'
import ScrollReveal from '../motion/ScrollReveal'
import styles from './ContactCta.module.css'

/**
 * お問い合わせへの誘導パネル（画面内に入ると下からフェードイン）
 * - variant: top（TOPページ。説明文あり）、default（下層ページ）
 */
function ContactCta({ variant = 'default', description }) {
  return (
    <section className={styles.section} aria-labelledby="contact-cta-heading">
      <ScrollReveal direction="up">
        <Container className={`${styles.panel} ${styles[variant]}`}>
          <h2 id="contact-cta-heading" className={styles.heading}>
            採用・業務のお悩みを
            <br className="br-sp" />
            ご相談ください
          </h2>
          {description && <p className={styles.description}>{description}</p>}
          <Button to="/contact" size="lg" className={styles.button}>
            お問い合わせ
          </Button>
        </Container>
      </ScrollReveal>
    </section>
  )
}

export default ContactCta
