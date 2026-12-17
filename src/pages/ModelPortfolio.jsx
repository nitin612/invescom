import { motion } from 'motion/react'
import { Coins, Eye, FileText, Layers, Wallet } from 'lucide-react'
import AllocationPlayground from '../components/AllocationPlayground'
import CtaBand from '../components/CtaBand'
import { PageHeader, Reveal, SectionHeading } from '../components/ui'
import { APPROACH_POINTS, JOURNEY } from '../data/site'

const STEP_ICONS = [Eye, Wallet, Layers, FileText, Coins]

export default function ModelPortfolio() {
  return (
    <>
      <PageHeader
        eyebrow="Learn by doing · The novel approach"
        title="The Model Portfolio"
        sub="The only membership where a real portfolio is built from scratch — in front of you — so you learn not just what to buy, but how much and why."
      />

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="How it works" title="Five principles behind every batch" />
          <div className="principles">
            {APPROACH_POINTS.map((p, i) => {
              const Icon = STEP_ICONS[i]
              return (
                <Reveal key={p.title} delay={i * 0.08} className="principle">
                  <span className="principle-num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="bento-icon">
                    <Icon size={22} />
                  </span>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <SectionHeading
            eyebrow="Try it yourself"
            title="Allocation is the skill nobody teaches"
            sub="Move the sliders to rate your conviction in each bucket and see how it turns into position sizes. This is the thinking we do live, with real money."
          />
          <Reveal>
            <AllocationPlayground />
          </Reveal>
          <p className="pg-note">Educational illustration only — not a recommended allocation.</p>
        </div>
      </section>

      <section className="section section-dark">
        <div className="grid-bg" aria-hidden="true" />
        <div className="container timeline-wrap">
          <SectionHeading light eyebrow="A batch, step by step" title="What your year looks like" />
          <div className="timeline">
            <motion.div
              className="timeline-rail"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 1.5, ease: 'easeInOut' }}
            />
            {JOURNEY.map((j, i) => (
              <Reveal key={j.title} delay={i * 0.12} className={`timeline-item ${i % 2 ? 'is-right' : ''}`}>
                <span className="timeline-dot" />
                <div className="timeline-card">
                  <span className="timeline-week">{j.week}</span>
                  <h3>{j.title}</h3>
                  <p>{j.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
