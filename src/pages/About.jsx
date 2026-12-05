import Container from '../components/ui/Container'
import Section from '../components/ui/Section'
import SectionHeading from '../components/ui/SectionHeading'
import ScrollReveal from '../components/motion/ScrollReveal'
import PageHero from '../components/sections/PageHero'
import ContactCta from '../components/sections/ContactCta'
import Timeline from '../components/lists/Timeline'
import ChipList from '../components/lists/ChipList'
import heroImageUrl from '../assets/images/about-pool.webp'
import reasonImageUrl from '../assets/images/about-coach.webp'
import styles from './About.module.css'

const CAREER = [
  { year: '2014', text: 'スポーツクラブで、水泳・体操のコーチとして指導を始める' },
  { year: '2018', text: '体操教室を開いて運営する' },
  { year: '2022', text: '営業職として入社。のちに営業マネージャーとして、新規営業の組織づくりと採用面接を担当' },
  { year: '2026', text: '複数企業の採用・営業支援を始める' },
]

const REASONS = [
  '最初に人に教えた仕事は、水泳でした。体格や柔軟性が違えば、合う泳ぎ方も違います。同じ教え方をしても、全員が前に進むわけではありません。',
  'その後、体操教室の運営や営業マネージャーとして、メンバーの育成や採用に携わりました。どの場面でもうれしかったのは、相手ができるようになって喜んでいる姿を見たときです。',
  '企業の採用や営業も同じだと考えています。会社ごと、状況ごとに、合うやり方は違います。型を当てはめるのではなく、その会社に合う進め方を一緒に考えます。',
  '自分が前に出なくても、採用した人や任せたメンバーが力を発揮して、会社に価値が残る。そういう形で、お役に立ちたいと思っています。',
]

const CERTIFICATIONS = [
  '公認水泳コーチ1（日本スポーツ協会）',
  '公認ジュニアスポーツ指導員（日本スポーツ協会）',
  'MOS Excel 2013',
]

function About() {
  return (
    <>
      <title>自己紹介｜Yuki Sakaki</title>

      <PageHero title="自己紹介" lead="採用・業務支援を行う榊 裕貴のプロフィールです。" image={heroImageUrl} />

      <Section className={styles.profile} aria-labelledby="about-profile-heading">
        <ScrollReveal direction="up">
          <SectionHeading id="about-profile-heading">榊 裕貴 / 採用・業務支援</SectionHeading>
        </ScrollReveal>
        <ScrollReveal direction="left">
          <p className={styles.profileText}>
            スポーツのコーチとして指導の現場に立ち、その後、営業マネージャーとして新規営業の組織づくりと採用面接に携わってきました。現在は複数の企業で、採用と営業の支援をしています。
          </p>
        </ScrollReveal>
      </Section>

      <Section tone="background" className={styles.career} aria-labelledby="about-career-heading">
        <ScrollReveal direction="up">
          <SectionHeading id="about-career-heading">経歴</SectionHeading>
        </ScrollReveal>
        <Timeline items={CAREER} />
      </Section>

      <section className={styles.reason} aria-labelledby="about-reason-heading">
        <div className={styles.reasonBackground} aria-hidden="true">
          <img src={reasonImageUrl} alt="" className={styles.reasonImage} loading="lazy" />
        </div>
        <Container className={styles.reasonInner}>
          <ScrollReveal direction="up">
            <SectionHeading id="about-reason-heading">この仕事をしている理由</SectionHeading>
          </ScrollReveal>
          <ScrollReveal direction="left" className={styles.reasonBody}>
            {REASONS.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </ScrollReveal>
        </Container>
      </section>

      <Section
        tone="background"
        spacing="md"
        spacingSp="sm"
        className={styles.certifications}
        aria-labelledby="about-certifications-heading"
      >
        <ScrollReveal direction="up">
          <h2 id="about-certifications-heading" className={styles.certificationsHeading}>
            保有資格
          </h2>
        </ScrollReveal>
        <ChipList items={CERTIFICATIONS} />
      </Section>

      <ContactCta />
    </>
  )
}

export default About
