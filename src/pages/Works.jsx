import Section from '../components/ui/Section'
import SectionHeading from '../components/ui/SectionHeading'
import ScrollReveal from '../components/motion/ScrollReveal'
import PageHero from '../components/sections/PageHero'
import ContactCta from '../components/sections/ContactCta'
import MetricCard from '../components/cards/MetricCard'
import CaseStudyCard from '../components/cards/CaseStudyCard'
import { STAGGER_MS } from '../constants/motion'
import heroImageUrl from '../assets/images/works-chart.webp'
import subpage from '../styles/subpage.module.css'
import styles from './Works.module.css'

const METRICS = [
  { value: '12', unit: '社', label: '支援企業数' },
  { value: '50', unit: '名以上', label: '累計採用数' },
  { value: '06', unit: '業界', label: '対応した業界数' },
]

const CASE_STUDIES = [
  {
    industry: 'ヘルスケア・EC',
    title: '採用担当がいない組織で、10職種の採用を進める',
    challenge: '採用担当がおらず、COOが採用を兼任していた。契約書や業務委託の管理も整っていなかった。',
    action:
      '募集要件の整理から一次面談までを担当した。あわせて、契約書の整備と業務委託メンバーの管理体制づくりも進めた。',
    result: (
      <>
        応募588名、面接43名から<strong>13名が入社</strong>した（10職種・11募集）。採用費は1人あたり
        <strong>約2.8万円</strong>だった。
      </>
    ),
  },
  {
    industry: 'IT・セキュリティ',
    title: '社内に採用担当がいない中で、専門性の高い人材を確保する',
    challenge: 'ビジネス側の責任者が採用を兼任しており、進捗管理もできていなかった。',
    action:
      '要件作成から一次面談、進捗管理シートの整備までを担当した。業務委託エージェント14社とやり取りし、推薦を受ける流れをつくった。',
    result: (
      <>
        業務委託の専門人材<strong>4名が入社</strong>した。うち3名は<strong>2週間〜1か月</strong>
        ほどで確保した。代表やエンジニアは「面接するだけ」でよい体制になった。
      </>
    ),
  },
  {
    industry: '子ども向けサービス（送迎・学童）',
    title: '経験者がいない立ち上げ期の会社で、採用を一から整える',
    challenge: '営業・採用ともに経験者がおらず、ペルソナの設計から面談での見極めまで手が回っていなかった。',
    action:
      'ペルソナ設計、媒体の選定、一次面談、社内での受け入れまでを一貫して担当した。媒体ごとの費用を見ながら、運用を見直した。',
    result: (
      <>
        約9か月で<strong>16名が入社</strong>した。一次面談を通過した候補者の<strong>9割以上</strong>
        が採用に至った。
      </>
    ),
  },
]

function Works() {
  return (
    <>
      <title>実績｜Yuki Sakaki</title>

      <PageHero
        title="実績"
        lead="これまで支援した企業の一部を、業界別にご紹介します。社名は公開していません。"
        image={heroImageUrl}
      />

      <Section className={styles.content} aria-labelledby="works-metrics-heading">
        <ScrollReveal direction="up">
          <SectionHeading id="works-metrics-heading">数字サマリー</SectionHeading>
        </ScrollReveal>
        <div className={styles.metrics}>
          {METRICS.map((metric, index) => (
            <ScrollReveal
              key={metric.label}
              direction="left"
              delay={STAGGER_MS * index}
              className={subpage.revealItem}
            >
              <MetricCard value={metric.value} unit={metric.unit} label={metric.label} />
            </ScrollReveal>
          ))}
        </div>
      </Section>

      <Section tone="background" className={styles.content} aria-labelledby="works-cases-heading">
        <ScrollReveal direction="up">
          <SectionHeading id="works-cases-heading">支援事例</SectionHeading>
        </ScrollReveal>
        <div className={styles.cases}>
          {CASE_STUDIES.map((caseStudy) => (
            <ScrollReveal key={caseStudy.industry} direction="left">
              <CaseStudyCard
                industry={caseStudy.industry}
                title={caseStudy.title}
                challenge={caseStudy.challenge}
                action={caseStudy.action}
                result={caseStudy.result}
              />
            </ScrollReveal>
          ))}
        </div>
      </Section>

      <ContactCta />
    </>
  )
}

export default Works
