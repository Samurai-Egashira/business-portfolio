import Container from '../components/ui/Container'
import GoogleForm from '../components/form/GoogleForm'
import styles from './ContactPoc.module.css'

// Googleフォーム埋め込みの動作確認用ページ
function ContactPoc() {
  return (
    <Container className={styles.page}>
      <title>お問い合わせフォーム(試作)｜Yuki Sakaki</title>
      <h1>お問い合わせフォーム(試作)</h1>
      <p>Googleフォームの埋め込み表示を確認するためのテストページです。</p>
      <GoogleForm />
    </Container>
  )
}

export default ContactPoc
