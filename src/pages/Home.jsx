import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { LogoMark } from '../components/Logo'
import Arrow from '../components/Arrow'
import QuestionForm from '../components/QuestionForm'
import ThesisPreview from '../sections/ThesisPreview'
import {
  APPROACH_STEPS,
  BATCH,
  COMPARISON,
  FAQS,
  HERO_PHOTO,
  MENTORS,
  OFFERINGS,
  PILLARS,
  PRICE,
  REVIEWS,
  STATS,
  STOCKS,
  VIDEOS,
  YOUTUBE_URL,
  formatINR,
} from '../data/site'


// Hero

function BatchStrip() {
  const parts = [BATCH.status, BATCH.startDate && `Starts ${BATCH.startDate}`, BATCH.seats && `${BATCH.seats} seats`]
  return (
    <p className="batch-strip">
      <span className="batch-dot" aria-hidden="true" />
      <strong>{BATCH.name}</strong>
      {parts.filter(Boolean).map((p) => (
        <span key={p} className="batch-part">
          {p}
        </span>
      ))}
    </p>
  )
}

function Hero() {
  const [a, b] = MENTORS
  return (
    <section className="hero2" id="top">
      <div className="hero2-glow" aria-hidden="true" />
      <div className="wrap hero2-grid">
        <div className="hero2-copy">
          <BatchStrip />
          <h1 className="hero2-title">
            Become an <em>independent</em> investor.
          </h1>
          <p className="hero2-sub">
            The membership where we build a real portfolio from scratch, in front of you. Every idea, every thesis and
            every rupee of allocation, explained while it happens.
          </p>
          <div className="hero2-actions">
            <Link to="/join" className="btn-join btn-join-lg btn-join-action">
              <span className="btn-join-label">Join the batch</span>
              <span className="btn-join-cap" aria-hidden="true">
                <Arrow />
              </span>
            </Link>
            <a href="#offering" className="link-arrow">
              See what&rsquo;s inside <Arrow />
            </a>
          </div>
          <div className="hero2-mentors">
            <span className="hero2-avatars" aria-hidden="true">
              <img src={a.photo} alt="" />
              <img src={b.photo} alt="" />
            </span>
            <p>
              Learn with <strong>{a.fullName}</strong> and <strong>{b.fullName}</strong>
              <span>
                {a.short} &middot; {b.short}
              </span>
            </p>
          </div>
        </div>

        <div className="hero2-visual">
          <div className="hero2-photo">
            <img
              src={HERO_PHOTO}
              alt={`${a.fullName} and ${b.fullName}, co-founders of INVESCOM`}
              fetchPriority="high"
            />
          </div>
          <div className="float-card float-portfolio" aria-hidden="true">
            <p className="float-head">
              <span>Model portfolio</span>
              <span className="float-tag">Built live</span>
            </p>
            <ul>
              {STOCKS.map((s) => (
                <li key={s.name}>
                  <span className="float-name">{s.name.split(' ')[0]}</span>
                  <span className="float-bar">
                    <span style={{ width: `${s.weight * 3.6}%` }} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="float-card float-live" aria-hidden="true">
            <span className="live-dot" />
            <span>
              <strong>Weekly live Q&amp;A</strong>
              <span>With {a.name} and {b.name}</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

function Proof() {
  return (
    <section className="proof" aria-label="INVESCOM in numbers">
      <div className="wrap proof-grid">
        {STATS.map((s) => (
          <div key={s.label} className="proof-item" data-reveal>
            <p className="proof-value">{s.value}</p>
            <p className="proof-label">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

// Mentors

function MentorCard({ mentor, side }) {
  return (
    <article className={`mentor mentor-${side}`} data-reveal>
      <div className="mentor-photo">
        <img src={mentor.photo} alt={`${mentor.fullName}, ${mentor.role} of INVESCOM`} loading="lazy" />
      </div>
      <div className="mentor-body">
        <p className="mentor-role">{mentor.role}</p>
        <h3 className="mentor-name">{mentor.fullName}</h3>
        <dl className="mentor-facts">
          <div>
            <dt>Education</dt>
            <dd>{mentor.credential}</dd>
          </div>
          {mentor.experience && (
            <div>
              <dt>Experience</dt>
              <dd>{mentor.experience}</dd>
            </div>
          )}
        </dl>
      </div>
    </article>
  )
}

function Mentors() {
  const [a, b] = MENTORS
  return (
    <section className="section mentors-section" id="mentors">
      <div className="wrap">
        <header className="section-head" data-reveal>
          <p className="kicker">Who you&rsquo;ll be working with</p>
          <h2 className="section-title">
            Two investors. <em>One portfolio,</em> built with you.
          </h2>
        </header>

        <div className="mentor-trio">
          <MentorCard mentor={a} side="left" />
          <div className="lens" data-reveal>
            <svg className="lens-shape" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <path d="M9 0 H91 Q101 50 91 100 H9 Q-1 50 9 0 Z" />
            </svg>
            <div className="lens-content">
              <LogoMark size={40} className="lens-mark" />
              <p className="lens-title">
                Learn by <em>doing.</em>
              </p>
              <p className="lens-text">The only membership where we build a portfolio from scratch.</p>
              <a href="#approach" className="link-arrow link-light">
                The method <Arrow />
              </a>
            </div>
          </div>
          <MentorCard mentor={b} side="right" />
        </div>
      </div>
    </section>
  )
}

// What is INVESCOM

const PILLAR_ICONS = {
  Learn: 'M4 6.5c3-1.6 5.6-1.6 8 0v11c-2.4-1.6-5-1.6-8 0Zm8 0c2.4-1.6 5-1.6 8 0v11c-3-1.6-5.6-1.6-8 0',
  Track: 'M4 18h16M6 15l4-4 3 3 5-6M15 8h3v3',
  Allocate: 'M12 4v8l6.5 4.2M12 4a8 8 0 1 0 6.5 12.2',
}

function Pillars() {
  return (
    <section className="section pillars-section" id="about">
      <div className="wrap">
        <div className="pillars-head" data-reveal>
          <div>
            <p className="kicker">What is INVESCOM?</p>
            <h2 className="section-title">
              Not tips. Not theory. <em>A portfolio,</em> built with you.
            </h2>
          </div>
          <p className="pillars-quote">
            One insight can change your life. <em>Our aim is to deliver that insight.</em>
          </p>
        </div>
        <div className="pillars-grid">
          {PILLARS.map((p, i) => (
            <article key={p.title} className="pillar" data-reveal style={{ '--i': i }}>
              <div className={`pillar-media ${p.image ? 'has-image' : ''}`}>
                {p.image ? (
                  <img src={p.image} alt="" loading="lazy" />
                ) : (
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d={PILLAR_ICONS[p.title]} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
                <span className="pillar-n num">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

// The novel approach

const EQUAL = 100 / STOCKS.length

function FundVisual({ step }) {
  const pooled = step >= 1
  const built = step >= 2
  const thesis = step >= 3
  const sized = step >= 4
  return (
    <div className="fund" data-step={step}>
      <div className="fund-head">
        <span className="fund-label">Batch fund</span>
        <span className="fund-state">{APPROACH_STEPS[step].caption}</span>
      </div>

      <div className={`fund-pool ${pooled ? 'is-pooled' : ''} ${built ? 'is-split' : ''}`}>
        {Array.from({ length: 12 }).map((_, i) => (
          <span key={i} className="fund-unit" style={{ '--i': i }} />
        ))}
        <span className="fund-pool-label">{pooled ? 'Pooled for your batch' : 'Member contributions'}</span>
      </div>

      <ol className={`fund-rows ${built ? 'is-built' : ''}`}>
        {STOCKS.map((s, i) => {
          const w = sized ? s.weight : EQUAL
          return (
            <li key={s.name} style={{ '--i': i }}>
              <div className="fund-row-top">
                <span className="fund-name">{s.name}</span>
                <span className="fund-weight num">{built ? `${Math.round(w)}%` : ''}</span>
              </div>
              <div className="fund-bar">
                <span style={{ width: built ? `${w * 3.4}%` : '0%' }} />
              </div>
              {thesis && i === 0 && <p className="fund-note">{s.note}</p>}
            </li>
          )
        })}
      </ol>
      <p className="fund-foot">Illustration only. Weights are not live portfolio data.</p>
    </div>
  )
}

function Approach() {
  const [step, setStep] = useState(0)
  const refs = useRef([])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setStep(Number(e.target.dataset.index))
        })
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    refs.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section className="section approach dotted" id="approach">
      <div className="wrap">
        <header className="section-head" data-reveal>
          <p className="kicker">The novel approach</p>
          <h2 className="section-title">
            Model <em>Portfolio.</em>
          </h2>
          <p className="section-lede">
            Most programmes teach you what a good business looks like. We also show you what to do with the money: how
            much, when, and why.
          </p>
        </header>

        <div className="approach-grid">
          <div className="approach-visual">
            <FundVisual step={step} />
          </div>
          <ol className="approach-steps">
            {APPROACH_STEPS.map((s, i) => (
              <li
                key={s.title}
                ref={(el) => (refs.current[i] = el)}
                data-index={i}
                className={i === step ? 'is-active' : ''}
              >
                <span className="step-num num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

// Track record and offering

function TrackRecord() {
  return (
    <section className="section ledger-section" id="track-record">
      <div className="wrap ledger-solo">
        <div className="ledger" data-reveal>
          <header className="ledger-head">
            <p className="kicker kicker-light">Track record</p>
            <h2 className="section-title section-title-light">
              The stock <em>list.</em>
            </h2>
            <p className="ledger-sub">The businesses in our model portfolio. Hover a name for the short version of why.</p>
          </header>
          <table className="ledger-table">
            <thead>
              <tr>
                <th scope="col">No.</th>
                <th scope="col">Company</th>
                <th scope="col">Sector</th>
              </tr>
            </thead>
            <tbody>
              {STOCKS.map((s, i) => (
                <tr key={s.name} tabIndex={0}>
                  <td className="num">{String(i + 1).padStart(2, '0')}</td>
                  <td>
                    <span className="ledger-co">{s.name}</span>
                    <span className="ledger-note">{s.note}</span>
                  </td>
                  <td>{s.sector}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </section>
  )
}

// YouTube

const thumb = (id) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`

function Videos() {
  const [active, setActive] = useState(0)
  const [playing, setPlaying] = useState(false)
  const v = VIDEOS[active]

  const choose = (i) => {
    setActive(i)
    setPlaying(true)
  }

  return (
    <section className="section videos-section dotted" id="videos">
      <div className="wrap">
        <header className="videos-head" data-reveal>
          <div className="section-head section-head-left">
            <p className="kicker">On YouTube</p>
            <h2 className="section-title">
              Watch us <em>think.</em>
            </h2>
          </div>
          <a href={YOUTUBE_URL} target="_blank" rel="noreferrer" className="link-arrow">
            Visit @teaminvescom <Arrow />
          </a>
        </header>

        <div className="videos-grid" data-reveal>
          <div className="player-col">
          <div className="player">
            {playing ? (
              <iframe
                key={v.id}
                src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0&modestbranding=1`}
                title={v.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <button type="button" className="player-poster" onClick={() => setPlaying(true)}>
                <img src={thumb(v.id)} alt="" />
                <span className="player-play" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M8 5.5v13l10.5-6.5Z" fill="currentColor" />
                  </svg>
                </span>
                <span className="sr-only">Play video: {v.title}</span>
              </button>
            )}
          </div>
          <p className="player-meta">
            <span className="player-title">{v.title}</span>
            <span className="player-length num">{v.length}</span>
          </p>
          </div>

          <ol className="playlist">
            {VIDEOS.map((item, i) => (
              <li key={item.id}>
                <button
                  type="button"
                  className={`playlist-item ${i === active ? 'is-active' : ''}`}
                  aria-current={i === active ? 'true' : undefined}
                  onClick={() => choose(i)}
                >
                  <span className="playlist-thumb">
                    <img src={thumb(item.id)} alt="" loading="lazy" />
                  </span>
                  <span className="playlist-text">
                    <span className="playlist-title">{item.title}</span>
                    <span className="playlist-length num">{item.length}</span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

// Inside the membership

function MockWindow({ title, children, note = 'Illustration' }) {
  return (
    <div className="mock" aria-hidden="true">
      <div className="mock-bar">
        <span className="mock-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="mock-title">{title}</span>
        <span className="mock-note">{note}</span>
      </div>
      <div className="mock-body">{children}</div>
    </div>
  )
}

function Inside() {
  const [a, b] = MENTORS
  return (
    <section className="section inside-section" id="offering">
      <div className="inside-glow" aria-hidden="true" />
      <div className="wrap">
        <header className="inside-head" data-reveal>
          <p className="kicker kicker-light">Inside the membership</p>
          <h2 className="section-title section-title-light">
            Four things you get <em>as a member.</em>
          </h2>
        </header>

        <div className="inside-grid">
          <article className="inside-card inside-wide" data-reveal>
            <div className="inside-text">
              <span className="inside-n num">01</span>
              <h3>{OFFERINGS[0].title}</h3>
              <p>{OFFERINGS[0].text}</p>
            </div>
            <MockWindow title="Model portfolio">
              <table className="mock-table">
                <tbody>
                  {STOCKS.map((s) => (
                    <tr key={s.name}>
                      <td>{s.name}</td>
                      <td className="mock-sector">{s.sector}</td>
                      <td className="mock-weight">
                        <span className="mock-meter">
                          <span style={{ width: `${s.weight * 3.4}%` }} />
                        </span>
                      </td>
                      <td>
                        <span className="mock-chip">Thesis</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </MockWindow>
          </article>

          <article className="inside-card" data-reveal>
            <div className="inside-text">
              <span className="inside-n num">02</span>
              <h3>{OFFERINGS[1].title}</h3>
              <p>{OFFERINGS[1].text}</p>
            </div>
            <MockWindow title="Live class">
              <div className="mock-call">
                <div className="mock-slide">
                  <span className="mock-live">Live</span>
                  <p>How to read a business</p>
                  <span className="mock-lines">
                    <i />
                    <i />
                    <i />
                  </span>
                </div>
                <div className="mock-people">
                  <img src={a.photo} alt="" />
                  <img src={b.photo} alt="" />
                </div>
              </div>
            </MockWindow>
          </article>

          <article className="inside-card" data-reveal>
            <div className="inside-text">
              <span className="inside-n num">03</span>
              <h3>{OFFERINGS[2].title}</h3>
              <p>{OFFERINGS[2].text}</p>
            </div>
            <MockWindow title="Daily dashboard">
              <div className="mock-dash">
                <div className="mock-tile mock-tile-chart">
                  <span>Market read</span>
                  <svg viewBox="0 0 120 40" preserveAspectRatio="none">
                    <path d="M0 30 L15 26 L28 31 L42 20 L56 23 L70 14 L84 18 L98 9 L120 6" fill="none" stroke="currentColor" strokeWidth="2" />
                  </svg>
                </div>
                <div className="mock-tile">
                  <span>Sectors to watch</span>
                  <span className="mock-bars">
                    <i style={{ height: '70%' }} />
                    <i style={{ height: '45%' }} />
                    <i style={{ height: '85%' }} />
                    <i style={{ height: '30%' }} />
                    <i style={{ height: '60%' }} />
                  </span>
                </div>
                <div className="mock-tile mock-tile-wide">
                  <span>Results this week</span>
                  <span className="mock-lines">
                    <i />
                    <i />
                  </span>
                </div>
              </div>
            </MockWindow>
          </article>

          <article className="inside-card inside-wide" data-reveal>
            <div className="inside-text">
              <span className="inside-n num">04</span>
              <h3>{OFFERINGS[3].title}</h3>
              <p>{OFFERINGS[3].text}</p>
            </div>
            <MockWindow title="Weekly Q&A">
              <div className="mock-chat">
                <p className="mock-q">Why is this position smaller than the others?</p>
                <div className="mock-a">
                  <img src={a.photo} alt="" />
                  <p>Our conviction is lower until the next two quarters confirm the margins, so we started small.</p>
                </div>
                <p className="mock-q">What would make you add to it?</p>
              </div>
            </MockWindow>
          </article>
        </div>
      </div>
    </section>
  )
}

// Pricing

const Mark = ({ on }) =>
  on ? (
    <svg viewBox="0 0 20 20" className="cmp-yes" aria-label="Included">
      <path d="M4.5 10.5 8.2 14 15.5 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ) : (
    <svg viewBox="0 0 20 20" className="cmp-no" aria-label="Not included">
      <path d="M6 10h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )

function Pricing() {
  const save = Math.round((1 - PRICE.intro / PRICE.renewal) * 100)
  return (
    <section className="section pricing-section dotted" id="join">
      <div className="wrap">
        <header className="section-head" data-reveal>
          <p className="kicker">Membership</p>
          <h2 className="section-title">
            One plan. <em>Everything included.</em>
          </h2>
        </header>

        <div className="pricing-grid">
          <div className="plan" data-reveal>
            <div className="plan-top">
              <p className="plan-name">{BATCH.name} membership</p>
              <span className="plan-save">Save {save}%</span>
            </div>
            <div className="plan-price">
              <span className="plan-was num">{formatINR(PRICE.renewal)}</span>
              <span className="plan-now num">{formatINR(PRICE.intro)}</span>
              <span className="plan-per">first year</span>
            </div>
            <p className="plan-terms">
              Introductory price. {formatINR(PRICE.renewal)} per year from your 2nd year.
              {PRICE.taxNote && ` ${PRICE.taxNote}.`}
            </p>
            <ul className="plan-list">
              {OFFERINGS.map((o) => (
                <li key={o.title}>
                  <Mark on /> {o.title}
                </li>
              ))}
              <li>
                <Mark on /> Thesis and updates for every position
              </li>
            </ul>
            <Link to="/join" className="btn-join btn-join-lg btn-join-action plan-cta">
              <span className="btn-join-label">Join the batch</span>
              <span className="btn-join-cap" aria-hidden="true">
                <Arrow />
              </span>
            </Link>
            <p className="plan-fine">Educational membership. Not investment advice.</p>
          </div>

          <div className="compare" data-reveal>
            <table className="compare-table">
              <caption className="compare-caption">YouTube channel or membership?</caption>
              <thead>
                <tr>
                  <th scope="col">What you get</th>
                  <th scope="col">Free channel</th>
                  <th scope="col" className="compare-member">
                    Membership
                  </th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map((r) => (
                  <tr key={r.feature}>
                    <th scope="row">{r.feature}</th>
                    <td>{typeof r.free === 'boolean' ? <Mark on={r.free} /> : r.free}</td>
                    <td className="compare-member">{typeof r.member === 'boolean' ? <Mark on={r.member} /> : r.member}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}

// Reviews: only real comments, so the section is left out until there are some.

function Reviews() {
  if (!REVIEWS.length) return null
  return (
    <section className="section reviews-section" id="reviews">
      <div className="wrap">
        <header className="section-head" data-reveal>
          <p className="kicker">In their words</p>
          <h2 className="section-title">
            What members <em>say.</em>
          </h2>
        </header>
        <div className="reviews-grid">
          {REVIEWS.map((r) => (
            <figure key={r.quote} className="quote-card" data-reveal>
              <blockquote>{r.quote}</blockquote>
              <figcaption>
                <strong>{r.name}</strong>
                <span>{r.source}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

// FAQs and question

function Faqs() {
  return (
    <section className="section faq-section" id="faqs">
      <div className="wrap faq-grid">
        <div className="faq-side">
          <header className="section-head section-head-left" data-reveal>
            <p className="kicker">FAQs</p>
            <h2 className="section-title">
              Before you <em>join.</em>
            </h2>
            <p className="section-lede">
              Still curious? Watch our free videos on{' '}
              <a href={YOUTUBE_URL} target="_blank" rel="noreferrer" className="link-under">
                YouTube
              </a>
              .
            </p>
          </header>
          <QuestionForm />
        </div>
        <div className="faq-list" data-reveal>
          {FAQS.map((f) => (
            <details key={f.q} className="faq">
              <summary>
                <span>{f.q}</span>
                <span className="faq-icon" aria-hidden="true" />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Proof />
      <Mentors />
      <Pillars />
      <Approach />
      <TrackRecord />
      <ThesisPreview />
      <Inside />
      <Pricing />
      <Reviews />
      <Videos />
      <Faqs />
    </>
  )
}
