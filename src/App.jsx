import { useState } from 'react'
import './App.css'

const YOUTUBE_URL = 'https://www.youtube.com/@teaminvescom'
const YEAR = new Date().getFullYear()

const NAV_LINKS = [
  { href: '#team', label: "Who You'll Be Working With" },
  { href: '#approach', label: 'Learn By Doing' },
  { href: '#track-record', label: 'Track Record' },
  { href: '#offering', label: 'Offering' },
  { href: '#join', label: 'Join' },
  { href: '#faqs', label: 'FAQs' },
]

const MENTORS = [
  {
    name: 'Mayank',
    initials: 'M',
    credential: 'Oxford MBA',
    experience: 'Years of hands-on experience in equity research and portfolio building.',
  },
  {
    name: 'Vinayak',
    initials: 'V',
    credential: 'IIM Indore',
    experience: 'Years of hands-on experience in equity markets and capital allocation.',
  },
]

const APPROACH_POINTS = [
  'Our aim is to make you an independent investor.',
  'Your contribution to INVESCOM will be placed in a fund.',
  'At the start of your batch, this fund will be used to build a portfolio right in front of you.',
  'We will share ideas, thesis, updates on developments and our expectations.',
  'Moreover, we will deploy money based on our experience — so you learn allocation, not just stock picking.',
]

const STOCKS = [
  'Investment & Precision Castings',
  'Marksans Pharma',
  'Yash Highvoltage',
  'Aimtron Electronics',
  'Standard Electricals',
]

const OFFERINGS = [
  { title: 'Model Portfolio', text: 'A real portfolio built from scratch with every decision explained.' },
  { title: 'Live Course for Learners', text: 'Structured live classes in your first month to build the foundation.' },
  { title: 'Exclusive Daily Dashboard', text: 'Follow the markets closely with a daily snapshot curated by us.' },
  { title: 'Weekly Q&A Sessions', text: 'Ask us anything — live, every week.' },
]

const FAQS = [
  {
    q: 'Who is INVESCOM for?',
    a: 'Anyone who wants to learn how to research, pick and allocate to stocks on their own — from beginners to investors who want a structured process.',
  },
  {
    q: 'What does "Learn by Doing" mean?',
    a: 'Instead of only theory, we build a model portfolio from scratch at the start of each batch and walk you through every idea, thesis and allocation decision as it happens.',
  },
  {
    q: 'How much does it cost?',
    a: 'The introductory offer is ₹9,999 for the first year. From the second year onwards, the membership is ₹15,000 per year.',
  },
  {
    q: 'Do you give buy/sell tips?',
    a: 'No. Our goal is to make you an independent investor. We share our research and reasoning so you can make your own decisions.',
  },
  {
    q: 'Where can I see your content before joining?',
    a: 'Check out our YouTube channel @teaminvescom for free videos and market discussions.',
  },
]

function Logo({ size = 44 }) {
  return <img src="/logo.jpeg" alt="INVESCOM logo" width={size} height={size} className="logo-img" />
}

function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="header">
      <div className="container header-inner">
        <a href="#top" className="brand" onClick={() => setOpen(false)}>
          <Logo />
          <span className="brand-text">
            <span className="brand-name">INVESCOM</span>
            <span className="brand-tag">Become Independent</span>
          </span>
        </a>
        <button
          className="menu-btn"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
          <span />
        </button>
        <nav className={`nav ${open ? 'nav-open' : ''}`}>
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <a href="#join" className="btn btn-primary nav-cta" onClick={() => setOpen(false)}>
            Join Now
          </a>
        </nav>
      </div>
    </header>
  )
}

function MentorCard({ mentor }) {
  return (
    <div className="mentor-card">
      <div className="mentor-avatar">{mentor.initials}</div>
      <h3>{mentor.name}</h3>
      <span className="mentor-badge">{mentor.credential}</span>
      <p>{mentor.experience}</p>
    </div>
  )
}

function Hero() {
  return (
    <section className="hero" id="team">
      <div className="container">
        <p className="eyebrow center">Who you'll be working with</p>
        <div className="hero-grid">
          <MentorCard mentor={MENTORS[0]} />
          <div className="hero-center">
            <h1>
              Learn By <span className="accent">Doing!</span>
            </h1>
            <p className="hero-sub">
              The only membership where we will build a portfolio <strong>from scratch</strong> — right in
              front of you.
            </p>
            <div className="hero-actions">
              <a href="#join" className="btn btn-primary">Join Today</a>
              <a href={YOUTUBE_URL} target="_blank" rel="noreferrer" className="btn btn-outline">
                Watch on YouTube
              </a>
            </div>
          </div>
          <MentorCard mentor={MENTORS[1]} />
        </div>
      </div>
    </section>
  )
}

function Approach() {
  return (
    <section className="section" id="approach">
      <div className="container">
        <p className="eyebrow center">Only membership with a model portfolio</p>
        <h2 className="section-title">The Novel Approach: Model Portfolio</h2>
        <ol className="approach-list">
          {APPROACH_POINTS.map((point, i) => (
            <li key={i}>
              <span className="step">{String(i + 1).padStart(2, '0')}</span>
              <p>{point}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function TrackRecordAndOffering() {
  return (
    <section className="section section-tint">
      <div className="container two-col">
        <div className="panel" id="track-record">
          <div className="panel-head">
            <h2>Track Record</h2>
            <p>Stock List</p>
          </div>
          <ul className="stock-list">
            {STOCKS.map((s) => (
              <li key={s}>
                <span className="tick">✓</span>
                {s}
              </li>
            ))}
          </ul>
        </div>
        <div className="panel" id="offering">
          <div className="panel-head">
            <h2>Offering</h2>
            <p>What you get as a member</p>
          </div>
          <ul className="offer-list">
            {OFFERINGS.map((o) => (
              <li key={o.title}>
                <h3>{o.title}</h3>
                <p>{o.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function Join() {
  return (
    <section className="section" id="join">
      <div className="container">
        <div className="join-card">
          <h2>Join Us Today!</h2>
          <p className="join-label">Introductory Offer</p>
          <div className="price">
            <span className="currency">₹</span>9,999
          </div>
          <p className="join-note">
            Then ₹15,000 per year from the 2nd year onwards.
          </p>
          <a href="#faqs" className="btn btn-light">Become an Independent Investor</a>
        </div>
      </div>
    </section>
  )
}

function Faqs() {
  const [openIdx, setOpenIdx] = useState(0)
  const [sent, setSent] = useState(false)

  return (
    <section className="section section-tint" id="faqs">
      <div className="container faq-wrap">
        <div>
          <h2 className="section-title left">Have a Question?</h2>
          <div className="faq-list">
            {FAQS.map((f, i) => (
              <div key={f.q} className={`faq ${openIdx === i ? 'faq-open' : ''}`}>
                <button onClick={() => setOpenIdx(openIdx === i ? -1 : i)} aria-expanded={openIdx === i}>
                  {f.q}
                  <span className="faq-icon">{openIdx === i ? '−' : '+'}</span>
                </button>
                {openIdx === i && <p>{f.a}</p>}
              </div>
            ))}
          </div>
        </div>
        <form
          className="ask-form"
          onSubmit={(e) => {
            e.preventDefault()
            setSent(true)
            e.target.reset()
          }}
        >
          <h3>Ask us directly</h3>
          <input type="text" name="name" placeholder="Your name" required />
          <input type="email" name="email" placeholder="Your email" required />
          <textarea name="question" rows="4" placeholder="Your question" required />
          <button type="submit" className="btn btn-primary">Send Question</button>
          {sent && <p className="form-ok">Thanks! We'll get back to you soon.</p>}
        </form>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="brand">
          <Logo size={36} />
          <span className="brand-text">
            <span className="brand-name">INVESCOM</span>
            <span className="brand-tag">Become Independent</span>
          </span>
        </div>
        <a href={YOUTUBE_URL} target="_blank" rel="noreferrer" className="footer-yt">
          YouTube · @teaminvescom
        </a>
      </div>
      <div className="container">
        <p className="disclaimer">
          Disclaimer: Content shared by INVESCOM is for educational purposes only and is not investment advice.
          Investments in securities are subject to market risks. Past performance does not guarantee future
          returns.
        </p>
        <p className="copyright">© {YEAR} INVESCOM. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <div id="top">
      <Header />
      <main>
        <Hero />
        <Approach />
        <TrackRecordAndOffering />
        <Join />
        <Faqs />
      </main>
      <Footer />
    </div>
  )
}
