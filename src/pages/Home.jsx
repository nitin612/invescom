import { motion } from 'motion/react'
import { Check, FileText, GraduationCap, LayoutDashboard, MessagesSquare, PieChart, Play, Sparkles, X } from 'lucide-react'
import HeroVisual from '../components/HeroVisual'
import Marquee from '../components/Marquee'
import CtaBand from '../components/CtaBand'
import { ButtonLink, Reveal, SectionHeading } from '../components/ui'
import { FaqList, MentorCard } from '../components/blocks'
import { APPROACH_POINTS, FAQS, JOURNEY, MENTORS, OFFERINGS, PRICE, YOUTUBE_URL } from '../data/site'

const ICONS = { PieChart, GraduationCap, LayoutDashboard, MessagesSquare, FileText }

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
})

function Hero() {
  return (
    <section className="hero">
      <div className="grid-bg" aria-hidden="true" />
      <div className="glow glow-a" aria-hidden="true" />
      <div className="glow glow-b" aria-hidden="true" />
      <div className="container hero-inner">
        <div className="hero-copy">
          <motion.span className="hero-pill" {...fadeUp(0)}>
            <Sparkles size={14} /> The only membership with a live model portfolio
          </motion.span>
          <motion.h1 {...fadeUp(0.1)}>
            Learn by <em>doing.</em>
            <br />
            Become <span className="hl">independent.</span>
          </motion.h1>
          <motion.p className="hero-sub" {...fadeUp(0.2)}>
            We build a real portfolio from scratch — right in front of you. Every idea, every thesis, every rupee
            allocated, explained by mentors from <strong>Oxford</strong> and <strong>IIM Indore</strong>.
          </motion.p>
          <motion.div className="hero-actions" {...fadeUp(0.3)}>
            <ButtonLink to="/membership#join" variant="primary" arrow>
              Join for ₹{PRICE.intro}
            </ButtonLink>
            <ButtonLink href={YOUTUBE_URL} variant="ghost-light">
              <Play size={16} className="inline-icon" /> Watch on YouTube
            </ButtonLink>
          </motion.div>
          <motion.div className="hero-mentors" {...fadeUp(0.4)}>
            <div className="hero-avatars">
              {MENTORS.map((m) => (
                <span key={m.slug}>{m.initials}</span>
              ))}
            </div>
            <p>
              Mentored by <strong>Mayank</strong> (Oxford MBA) &amp; <strong>Vinayak</strong> (IIM Indore)
            </p>
          </motion.div>
        </div>
        <HeroVisual />
      </div>
      <Marquee />
    </section>
  )
}

function Mentors() {
  return (
    <section className="section" id="team">
      <div className="container">
        <SectionHeading
          eyebrow="Who you'll be working with"
          title="Two investors. One portfolio. Zero hidden reasoning."
          sub="You learn directly from the people deploying the money — not from a script."
        />
        <div className="mentor-showcase">
          <Reveal delay={0}>
            <MentorCard mentor={MENTORS[0]} />
          </Reveal>
          <Reveal delay={0.1} className="mentor-center">
            <div className="mentor-center-inner">
              <span className="eyebrow">Learn by doing</span>
              <h3>
                The only membership where we build a portfolio <em>from scratch.</em>
              </h3>
              <ButtonLink to="/mentors" variant="outline" arrow>
                Meet the mentors
              </ButtonLink>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <MentorCard mentor={MENTORS[1]} />
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function NovelApproach() {
  return (
    <section className="section section-dark approach">
      <div className="grid-bg" aria-hidden="true" />
      <div className="container approach-inner">
        <div className="approach-sticky">
          <SectionHeading
            align="left"
            light
            eyebrow="The novel approach"
            title="Model Portfolio — real money, real decisions, in real time."
            sub="Most courses teach you what a good stock looks like. We show you what to actually do with your money."
          />
          <Reveal delay={0.2}>
            <ButtonLink to="/model-portfolio" variant="light" arrow>
              See how it works
            </ButtonLink>
          </Reveal>
        </div>
        <ol className="approach-steps">
          {APPROACH_POINTS.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 0.05} className="approach-step">
              <span className="approach-num">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Journey() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Your year with INVESCOM"
          title="From first lesson to independent investor"
        />
        <div className="journey">
          <div className="journey-line" aria-hidden="true">
            <motion.span
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.6, ease: 'easeInOut' }}
            />
          </div>
          {JOURNEY.map((j, i) => (
            <Reveal key={j.title} delay={0.2 + i * 0.15} className="journey-step">
              <span className="journey-dot">{i + 1}</span>
              <span className="journey-week">{j.week}</span>
              <h3>{j.title}</h3>
              <p>{j.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Offering() {
  return (
    <section className="section section-tint">
      <div className="container">
        <SectionHeading
          eyebrow="Offering"
          title="Everything inside the membership"
          sub="Designed around one idea: you should understand every decision well enough to make it yourself."
        />
        <div className="bento">
          {OFFERINGS.map((o, i) => {
            const Icon = ICONS[o.icon]
            return (
              <Reveal key={o.title} delay={i * 0.08} className={`bento-card ${o.size === 'lg' ? 'bento-lg' : ''}`}>
                <span className="bento-icon">
                  <Icon size={22} />
                </span>
                <h3>{o.title}</h3>
                <p>{o.text}</p>
                {o.size === 'lg' && (
                  <div className="bento-visual" aria-hidden="true">
                    {[62, 48, 74, 40, 88, 56, 70].map((h, k) => (
                      <motion.span
                        key={k}
                        initial={{ height: 0 }}
                        whileInView={{ height: `${h}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.3 + k * 0.07 }}
                      />
                    ))}
                  </div>
                )}
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Difference() {
  const rows = [
    ['Watch theory videos', 'Watch a real portfolio being built'],
    ['Get a list of stock names', 'Get the full thesis and expectations'],
    ['Guess how much to buy', 'Learn position sizing and allocation'],
    ['Stay dependent on tips', 'Become an independent investor'],
  ]
  return (
    <section className="section">
      <div className="container">
        <SectionHeading eyebrow="Why INVESCOM" title="Not another stock course" />
        <Reveal className="diff">
          <div className="diff-col diff-them">
            <h3>Typical courses</h3>
            {rows.map(([them]) => (
              <p key={them}>
                <X size={16} /> {them}
              </p>
            ))}
          </div>
          <div className="diff-col diff-us">
            <h3>INVESCOM</h3>
            {rows.map(([, us]) => (
              <p key={us}>
                <Check size={16} /> {us}
              </p>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function YouTube() {
  return (
    <section className="section section-tint">
      <div className="container yt">
        <Reveal className="yt-copy">
          <span className="eyebrow">Free on YouTube</span>
          <h2>See how we think before you join</h2>
          <p>
            Our channel <strong>@teaminvescom</strong> shares market discussions, stock breakdowns and investing
            frameworks — completely free.
          </p>
          <ButtonLink href={YOUTUBE_URL} variant="primary" arrow>
            Visit the channel
          </ButtonLink>
        </Reveal>
        <Reveal delay={0.15}>
          <a href={YOUTUBE_URL} target="_blank" rel="noreferrer" className="yt-frame" aria-label="Open YouTube channel">
            <div className="grid-bg" aria-hidden="true" />
            <span className="yt-play">
              <Play size={30} fill="currentColor" />
            </span>
            <span className="yt-label">youtube.com/@teaminvescom</span>
          </a>
        </Reveal>
      </div>
    </section>
  )
}

function FaqPreview() {
  return (
    <section className="section">
      <div className="container faq-preview">
        <SectionHeading
          align="left"
          eyebrow="FAQs"
          title="Have a question?"
          sub="Quick answers to what people ask us most."
        />
        <div>
          <FaqList items={FAQS.slice(0, 4)} />
          <Reveal className="faq-more">
            <ButtonLink to="/faqs" variant="outline" arrow>
              All FAQs
            </ButtonLink>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Mentors />
      <NovelApproach />
      <Journey />
      <Offering />
      <Difference />
      <YouTube />
      <FaqPreview />
      <CtaBand />
    </>
  )
}
