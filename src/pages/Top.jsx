import Button from '../components/ui/Button'
import Container from '../components/ui/Container'
import Section from '../components/ui/Section'
import SectionHeading from '../components/ui/SectionHeading'
import TextLink from '../components/ui/TextLink'
import ScrollReveal from '../components/motion/ScrollReveal'
import ContactCta from '../components/sections/ContactCta'
import ServiceCard from '../components/cards/ServiceCard'
import StrengthCard from '../components/cards/StrengthCard'
import { HERO_COPY_DELAY_MS, STAGGER_MS } from '../constants/motion'
import heroImageUrl from '../assets/images/hero-handshake.webp'
import styles from './Top.module.css'

const SERVICES = [
  {
    title: '採用支援',
    body: (
      <>
        募集の設計から面接まで。
        <br className="br-sp" />
        採用の実務をまとめて任せられます。
      </>
    ),
  },
  {
    title: '業務支援',
    body: (
      <>
        営業の立ち上げや業務の整理を、
        <br className="br-sp" />
        実行まで一緒に進めます。
      </>
    ),
  },
]

const STRENGTHS = [
  {
    title: '事業側で採用してきた経験',
    body: '人事の立場だけでなく、事業部の採用担当・面接官として採用に関わってきました。現場が求める人物像を、募集と選考に落とし込みます。',
  },
  {
    title: '採用と営業を一人で通せる',
    body: '採用の相談から営業の立ち上げまで、窓口は一人です。同じ話を何度もする必要がありません。',
  },
  {
    title: '20名以上の育成・輩出実績',
    body: '営業メンバーを20名以上育成し、マネージャー3名・リーダー3名が昇格しました。',
  },
]

// ページ読み込み時、キャッチコピー → 説明文 → ボタンの順に表示する
const heroDelay = (step) => ({ '--motion-delay': `${HERO_COPY_DELAY_MS + STAGGER_MS * step}ms` })

function Top() {
  return (
    <>
      <title>Yuki Sakaki｜採用・業務支援</title>

      <section className={styles.hero}>
        <div className={styles.heroBackground} aria-hidden="true">
          <img
            src={heroImageUrl}
            alt=""
            className={`${styles.heroImage} motion-focus-in`}
            fetchPriority="high"
          />
        </div>
        <Container className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <h1 className={`${styles.heroTitle} motion-focus-in`} style={heroDelay(0)}>
              事業側で採用してきた人が、採用を支援します。
            </h1>
            <p className={`${styles.heroLead} motion-focus-in`} style={heroDelay(1)}>
              求人票づくりから面接、入社後の立ち上がりまで。営業の立ち上げや業務改善も、同じ担当者に相談できます。
            </p>
            <div className={`${styles.heroActions} motion-focus-in`} style={heroDelay(2)}>
              <Button to="/contact">まずは相談する（お問い合わせへ）</Button>
              <Button to="/services">事業内容を見る</Button>
            </div>
          </div>
        </Container>
      </section>

      <Section className={styles.stack} aria-labelledby="top-services-heading">
        <ScrollReveal direction="up">
          <SectionHeading id="top-services-heading" size="lg">
            事業内容
          </SectionHeading>
        </ScrollReveal>
        <div className={styles.serviceCards}>
          {SERVICES.map((service, index) => (
            <ScrollReveal
              key={service.title}
              direction={index % 2 === 0 ? 'left' : 'right'}
              className={styles.cardItem}
            >
              <ServiceCard title={service.title} body={service.body} />
            </ScrollReveal>
          ))}
        </div>
        <TextLink to="/services">事業内容を詳しく見る →</TextLink>
      </Section>

      <Section tone="background" className={styles.stack} aria-labelledby="top-strengths-heading">
        <ScrollReveal direction="up">
          <SectionHeading id="top-strengths-heading" size="lg">
            3つの強み
          </SectionHeading>
        </ScrollReveal>
        <div className={styles.strengthCards}>
          {STRENGTHS.map((strength, index) => (
            <ScrollReveal
              key={strength.title}
              direction="left"
              delay={STAGGER_MS * index}
              className={styles.cardItem}
            >
              <StrengthCard title={strength.title} body={strength.body} />
            </ScrollReveal>
          ))}
        </div>
      </Section>

      <Section className={styles.caseStudies} aria-labelledby="top-case-studies-heading">
        <ScrollReveal direction="up">
          <SectionHeading id="top-case-studies-heading" size="lg">
            支援の事例
          </SectionHeading>
        </ScrollReveal>
        <ScrollReveal direction="left" className={styles.caseStudiesBody}>
          <p className={styles.caseStudiesText}>業界ごとに、どんな課題をどう解決したかをまとめています。</p>
          <Button to="/works">実績を見る →</Button>
        </ScrollReveal>
      </Section>

      <ContactCta
        variant="top"
        description={
          <>
            まずは現在の状況をお聞かせください。
            <br className="br-sp" />
            ※コピーは仮置きです。
          </>
        }
      />
    </>
  )
}

export default Top
