import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { LogoMark, Tick } from '../components/Logo'
import Arrow from '../components/Arrow'
import QuestionForm from '../components/QuestionForm'
import ThesisPreview from '../sections/ThesisPreview'
import Playground from '../sections/Playground'
import {
  APPROACH_STEPS,
  FAQS,
  MENTORS,
  OFFERINGS,
  PRICE,
  STOCKS,
  VIDEOS,
  YOUTUBE_URL,
  formatINR,
} from '../data/site'


// Hero

// The tick from the logo, drawn and then carried on as a rising portfolio line.
function HeroLine() {
  return (
    <svg className="hero-line" viewBox="0 0 1000 600" preserveAspectRatio="xMaxYMid meet" aria-hidden="true">
      <defs>
        <linearGradient id="heroFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#22507a" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#22507a" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="heroFade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#fff" stopOpacity="0" />
          <stop offset="35%" stopColor="#fff" stopOpacity="1" />
        </linearGradient>
        <mask id="heroMask">
          <rect x="0" y="0" width="1000" height="600" fill="url(#heroFade)" />
        </mask>
      </defs>
      <path
        className="hero-area"
        d="M70 330 L180 445 L270 380 L330 402 L430 300 L492 328 L590 222 L652 246 L752 148 L812 170 L950 48 L950 600 L70 600 Z"
        fill="url(#heroFill)"
        mask="url(#heroMask)"
      />
      <path
        className="hero-stroke"
        pathLength="1"
        d="M70 330 L180 445 L270 380 L330 402 L430 300 L492 328 L590 222 L652 246 L752 148 L812 170 L950 48"
        fill="none"
        stroke="#22507a"
        strokeWidth="2.25"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <g className="hero-nodes">
        <g style={{ '--d': '1.1s' }}>
          <circle cx="430" cy="300" r="5" />
          <text x="446" y="292">Idea</text>
        </g>
        <g style={{ '--d': '1.5s' }}>
          <circle cx="590" cy="222" r="5" />
          <text x="606" y="214">Thesis</text>
        </g>
        <g style={{ '--d': '1.9s' }}>
          <circle cx="752" cy="148" r="5" />
          <text x="768" y="140">Allocation</text>
        </g>
        <g style={{ '--d': '2.3s' }} className="hero-node-end">
          <circle cx="950" cy="48" r="7" />
        </g>
      </g>
    </svg>
  )
}

function Hero() {
  return (
    <section className="hero dotted" id="top">
      <HeroLine />
      <div className="wrap hero-inner">
        <p className="kicker hero-kicker">
          <Tick /> A membership for Indian equity investors
        </p>
        <h1 className="hero-title">
          <span className="line">
            <span>Become an</span>
          </span>{' '}
          <span className="line">
            <span>
              <em>independent</em>
            </span>
          </span>{' '}
          <span className="line">
            <span>investor.</span>
          </span>
        </h1>
        <div className="hero-foot">
          <p className="hero-sub">
            The only membership where we build a real portfolio from scratch, in front of you. Every idea, every thesis
            and every rupee of allocation, explained while it happens.
          </p>
          <div className="hero-actions">
            <Link to="/join" className="btn-join btn-join-lg">
              <span className="btn-join-label">Join the batch</span>
              <span className="btn-join-cap" aria-hidden="true">
                <Arrow />
              </span>
            </Link>
            <a href="#approach" className="link-arrow">
              See how it works <Arrow />
            </a>
          </div>
        </div>

        <dl className="hero-facts">
          <div>
            <dt>Your mentors</dt>
            <dd>Oxford MBA and IIM Indore</dd>
          </div>
          <div>
            <dt>The method</dt>
            <dd>A portfolio built live</dd>
          </div>
          <div>
            <dt>First year</dt>
            <dd>
              <span className="num">{formatINR(PRICE.intro)}</span> introductory
            </dd>
          </div>
        </dl>
      </div>
    </section>
  )
}

// Mentors

function MentorCard({ mentor, side }) {
  return (
    <article className={`mentor mentor-${side}`} data-reveal>
      <div className="mentor-photo">
        <img src={mentor.photo} alt={`${mentor.name}, ${mentor.role} of INVESCOM`} loading="lazy" />
      </div>
      <div className="mentor-body">
        <p className="mentor-role">{mentor.role}</p>
        <h3 className="mentor-name">{mentor.name}</h3>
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

function Insight() {
  return (
    <section className="insight" aria-label="Our aim">
      <div className="wrap">
        <p className="insight-text" data-reveal>
          One <em>insight</em> can change your life.
          <br />
          Our <em>aim</em> is to deliver that insight.
        </p>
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
      <div className="wrap ledger-grid">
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

        <div className="offering" id="offering" data-reveal>
          <p className="kicker kicker-light">Offering</p>
          <h2 className="section-title section-title-light">
            What you <em>get.</em>
          </h2>
          <ol className="offer-list">
            {OFFERINGS.map((o, i) => (
              <li key={o.title}>
                <span className="offer-n">{['i', 'ii', 'iii', 'iv'][i]}</span>
                <div>
                  <h3>{o.title}</h3>
                  <p>{o.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="offer-price">
            <div>
              <p className="offer-amount num">{formatINR(PRICE.intro)}</p>
              <p className="offer-terms">
                Introductory offer. Then {formatINR(PRICE.renewal)} per year from your 2nd year onwards.
              </p>
            </div>
            <Link to="/join" className="btn btn-cream">
              Join <Arrow />
            </Link>
          </div>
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

// Join

function JoinBand() {
  return (
    <section className="section join-section dotted" id="join">
      <div className="wrap">
        <div className="certificate" data-reveal>
          <LogoMark size={520} className="certificate-watermark" />
          <div className="certificate-inner">
            <div className="certificate-main">
              <div className="certificate-seal" aria-hidden="true">
                <svg viewBox="0 0 120 120">
                  <defs>
                    <path id="sealPath" d="M60 60 m-48 0 a48 48 0 1 1 96 0 a48 48 0 1 1 -96 0" />
                  </defs>
                  <text>
                    <textPath href="#sealPath">INVESCOM • BECOME INDEPENDENT • MEMBER •</textPath>
                  </text>
                </svg>
                <LogoMark size={30} className="certificate-seal-mark" />
              </div>
              <p className="kicker">Join us today</p>
              <h2 className="certificate-title">
                Your seat in the <em>next batch.</em>
              </h2>
              <div className="certificate-price">
                <span className="num">{formatINR(PRICE.intro)}</span>
                <span className="certificate-per">first year</span>
              </div>
              <p className="certificate-terms">
                Introductory offer. {formatINR(PRICE.renewal)} per year from the 2nd year onwards.
              </p>
            </div>
            <div className="certificate-side">
              <p className="certificate-side-head">Everything included</p>
              <ul className="certificate-list">
                {OFFERINGS.map((o) => (
                  <li key={o.title}>
                    <Tick /> {o.title}
                  </li>
                ))}
              </ul>
              <Link to="/join" className="btn-join btn-join-lg">
                <span className="btn-join-label">Continue to enrolment</span>
                <span className="btn-join-cap" aria-hidden="true">
                  <Arrow />
                </span>
              </Link>
            </div>
          </div>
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
      <Mentors />
      <Insight />
      <Approach />
      <Playground />
      <TrackRecord />
      <ThesisPreview />
      <Videos />
      <JoinBand />
      <Faqs />
    </>
  )
}
