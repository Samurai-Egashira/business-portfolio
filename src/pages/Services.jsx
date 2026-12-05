import Section from '../components/ui/Section'
import SectionHeading from '../components/ui/SectionHeading'
import ScrollReveal from '../components/motion/ScrollReveal'
import PageHero from '../components/sections/PageHero'
import ContactCta from '../components/sections/ContactCta'
import FeatureCard from '../components/cards/FeatureCard'
import StepList from '../components/lists/StepList'
import { STAGGER_MS } from '../constants/motion'
import heroImageUrl from '../assets/images/services-documents.webp'
import subpage from '../styles/subpage.module.css'
import styles from './Services.module.css'

const SERVICES = [
  {
    id: 'recruiting',
    title: '採用支援',
    note: '（RPO・採用代行）',
    tone: 'surface',
    features: [
      { title: '求人票・スカウト文の作成', body: 'どんな人に来てほしいかを整理し、伝わる文章にします。' },
      { title: '母集団形成・スカウト運用', body: '候補者への声かけと返信対応を、日々進めます。' },
      { title: '面接代行・面接同席', body: '一次面接の代行や、面接に同席しての評価の支援をします。' },
      { title: '選考基準・評価シート設計', body: '誰が面接しても同じ基準で見られるようにします。' },
    ],
  },
  {
    id: 'operations',
    title: '業務支援',
    note: '（営業支援・バックオフィス・業務改善）',
    tone: 'background',
    features: [
      { title: '営業資料・トークスクリプト', body: '商品の伝え方を整え、誰が話しても同じ品質にします。' },
      { title: '新規営業の実行支援', body: 'リスト作りからアポイント獲得まで、実際に動いて支援します。' },
      { title: '営業組織の立ち上げ・育成', body: 'メンバーが自分で動けるようになるまで、育成の仕組みを作ります。' },
      { title: '業務フローの整理・改善', body: '今の進め方を整理し、無駄や詰まりを見つけて直します。' },
    ],
  },
]

const STEPS = [
  { title: '相談', body: '現在の状況と、困っていることをお聞きします。' },
  { title: '提案', body: 'やることと進め方をご提案します。納得いただけてから進めます。' },
  { title: '開始', body: '合意した範囲で支援を始めます。進めながら内容を見直せます。' },
]

// セクション背景と反転させたカードの背景色
const CARD_TONE = { surface: 'background', background: 'surface' }

function Services() {
  return (
    <>
      <title>事業内容｜Yuki Sakaki</title>

      <PageHero
        title="事業内容"
        lead="採用の実務と、営業・業務の立ち上げを支援します。社内で困っている部分だけ、必要な分をお任せいただけます。"
        image={heroImageUrl}
      />

      {SERVICES.map((service) => (
        <Section
          key={service.id}
          tone={service.tone}
          className={subpage.stack}
          aria-labelledby={`services-${service.id}-heading`}
        >
          <ScrollReveal direction="up">
            <SectionHeading id={`services-${service.id}-heading`} note={service.note}>
              {service.title}
            </SectionHeading>
          </ScrollReveal>
          <div className={styles.featureGrid}>
            {service.features.map((feature, index) => (
              <ScrollReveal
                key={feature.title}
                direction={index % 2 === 0 ? 'left' : 'right'}
                delay={STAGGER_MS * index}
                className={subpage.revealItem}
              >
                <FeatureCard title={feature.title} body={feature.body} tone={CARD_TONE[service.tone]} />
              </ScrollReveal>
            ))}
          </div>
        </Section>
      ))}

      <Section className={subpage.stack} aria-labelledby="services-steps-heading">
        <ScrollReveal direction="up">
          <SectionHeading id="services-steps-heading">支援の進め方</SectionHeading>
        </ScrollReveal>
        <StepList steps={STEPS} />
      </Section>

      <Section tone="background" spacing="md" className={styles.pricing} aria-labelledby="services-pricing-heading">
        <ScrollReveal direction="up">
          <h2 id="services-pricing-heading" className={styles.pricingHeading}>
            料金について
          </h2>
        </ScrollReveal>
        <ScrollReveal direction="left">
          <p className={styles.pricingText}>
            料金は、支援の範囲と期間によって変わります。お話を伺ったうえでご提案しますので、まずはご相談ください。
          </p>
        </ScrollReveal>
      </Section>

      <ContactCta />
    </>
  )
}

export default Services
