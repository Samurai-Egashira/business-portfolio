import Section from '../components/ui/Section'
import ScrollReveal from '../components/motion/ScrollReveal'
import PageHero from '../components/sections/PageHero'
import GoogleForm from '../components/form/GoogleForm'
import heroImageUrl from '../assets/images/hero-handshake.webp'
import styles from './Contact.module.css'

const PRIVACY_ITEMS = [
  {
    title: '取得する情報と利用目的',
    body: '本フォームでは、お名前、会社名、メールアドレスおよびご相談内容を取得します。取得した情報は、お問い合わせへの回答、内容の確認およびそれに伴うご連絡のために利用します。',
  },
  {
    title: '安全管理と第三者提供',
    body: '取得した個人情報は、漏えい、紛失、不正アクセスなどを防ぐため、適切に管理します。法令で認められる場合を除き、ご本人の同意なく第三者に提供しません。',
  },
  {
    title: 'Googleフォームの利用',
    body: '本フォームにはGoogleフォームを使用しています。Googleによる情報の取り扱いについては、Googleのプライバシーポリシーをご確認ください。',
  },
  {
    title: '個人情報に関するお問い合わせ',
    body: '個人情報の開示・訂正・利用停止などのご請求や、取り扱いに関するご質問は、本フォームから榊 裕貴までご連絡ください。法令に従って対応します。',
  },
]

function Contact() {
  return (
    <>
      <title>お問い合わせ｜Yuki Sakaki</title>

      <PageHero
        title="お問い合わせ"
        lead={
          <>
            採用や営業のことで、お困りのことがあればご相談ください。
            <br />
            内容がまとまっていなくても、大丈夫です。
          </>
        }
        image={heroImageUrl}
        leadAlign="start"
      />

      <Section spacingSp="sm" className={styles.content} aria-labelledby="contact-form-heading">
        <ScrollReveal direction="left" className={styles.formCard}>
          <div className={styles.formHeading}>
            <p className={styles.formLabel}>Googleフォーム</p>
            <h2 id="contact-form-heading" className={styles.formTitle}>
              お問い合わせフォーム
            </h2>
          </div>
          <GoogleForm />
        </ScrollReveal>

        <ScrollReveal as="section" direction="left" className={styles.privacy} aria-labelledby="contact-privacy-heading">
          <h2 id="contact-privacy-heading" className={styles.privacyTitle}>
            個人情報の取り扱い
          </h2>
          <div className={styles.privacyBody}>
            {PRIVACY_ITEMS.map((item) => (
              <div key={item.title}>
                <h3 className={styles.privacyItemTitle}>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </Section>
    </>
  )
}

export default Contact
