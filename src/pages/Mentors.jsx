import { Eye, Scale, Target } from 'lucide-react'
import CtaBand from '../components/CtaBand'
import { MentorCard } from '../components/blocks'
import { PageHeader, Reveal, SectionHeading } from '../components/ui'
import { MENTORS } from '../data/site'

const VALUES = [
  {
    icon: Eye,
    title: 'Radical transparency',
    text: 'You see the idea, the thesis, the size and the update. Nothing happens behind a curtain.',
  },
  {
    icon: Scale,
    title: 'Process over prediction',
    text: 'We teach a repeatable way to think about businesses — not a list of hot stocks.',
  },
  {
    icon: Target,
    title: 'Skin in the game',
    text: 'The portfolio uses real money, so every decision carries real weight — just like yours will.',
  },
]

export default function Mentors() {
  return (
    <>
      <PageHeader
        eyebrow="Who you'll be working with"
        title="Meet your mentors"
        sub="Two investors from Oxford and IIM Indore who will build a portfolio in front of you — and teach you to build your own."
      />

      <section className="section">
        <div className="container mentor-detail-grid">
          {MENTORS.map((m, i) => (
            <Reveal key={m.slug} delay={i * 0.12}>
              <MentorCard mentor={m} detailed />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <SectionHeading eyebrow="How we work" title="What we stand for" />
          <div className="values">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.1} className="value-card">
                <span className="bento-icon">
                  <v.icon size={22} />
                </span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
