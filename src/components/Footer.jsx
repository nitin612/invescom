import { useRef } from 'react'
import { Link } from 'react-router-dom'
import Arrow from './Arrow'
import { Wordmark } from './Logo'
import { CONTACT_EMAIL, LEGAL, NAV_LINKS, PRICE, WHATSAPP, YOUTUBE_URL, formatINR } from '../data/site'
import { POLICY_LINKS } from '../data/policies'

const YEAR = new Date().getFullYear()

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3.5" y="5.5" width="17" height="13" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="m4 6.5 8 6.2 8-6.2" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 3.6a8.4 8.4 0 0 0-7.2 12.7L3.7 20.3l4.1-1.1A8.4 8.4 0 1 0 12 3.6Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M9.2 8.1c.2-.4.4-.4.6-.4h.4c.2 0 .3 0 .5.4l.6 1.4c.1.2 0 .4-.1.5l-.4.5c-.1.1-.1.3 0 .4.5.9 1.3 1.7 2.3 2.2.2.1.3.1.4 0l.5-.6c.1-.2.3-.2.5-.1l1.4.7c.2.1.3.2.3.3 0 .5-.2 1.1-.7 1.4-.5.3-1.2.4-2 .1-1.9-.7-3.4-2-4.3-3.8-.4-.9-.4-1.9.0-2.6Z"
        fill="currentColor"
      />
    </svg>
  )
}

function YouTubeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2.75" y="5.5" width="18.5" height="13" rx="3.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10 9.2v5.6l4.8-2.8Z" fill="currentColor" />
    </svg>
  )
}

export default function Footer() {
  const giantRef = useRef(null)

  // A soft light follows the pointer across the large wordmark.
  const onMove = (e) => {
    const el = giantRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - r.left}px`)
    el.style.setProperty('--my', `${e.clientY - r.top}px`)
  }

  const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="site-footer" onPointerMove={onMove}>
      <div className="footer-glow" aria-hidden="true" />

      <div className="wrap">
        <div className="footer-call">
          <p className="footer-line">
            Become <em>independent.</em>
          </p>
          <div className="footer-call-side">
            <p>
              The next batch is open. {formatINR(PRICE.intro)} for your first year, then {formatINR(PRICE.renewal)} a
              year.
            </p>
            <Link to="/join" className="btn-join btn-join-light btn-join-lg">
              <span className="btn-join-label">Join the batch</span>
              <span className="btn-join-cap" aria-hidden="true">
                <Arrow />
              </span>
            </Link>
          </div>
        </div>

        <div className="footer-main">
          <div className="footer-brand">
            <Link to="/" aria-label="INVESCOM home" className="footer-wordmark">
              <Wordmark light />
            </Link>
            <p className="footer-about">
              A membership for Indian equity investors. We build a real portfolio from scratch, in front of you, and
              explain every decision while it happens.
            </p>
            <div className="footer-social">
              <a href={`mailto:${CONTACT_EMAIL}`} aria-label="Email INVESCOM">
                <MailIcon />
              </a>
              <a href={WHATSAPP.url} target="_blank" rel="noreferrer" aria-label="Message INVESCOM on WhatsApp">
                <WhatsAppIcon />
              </a>
              <a href={YOUTUBE_URL} target="_blank" rel="noreferrer" aria-label="INVESCOM on YouTube">
                <YouTubeIcon />
              </a>
            </div>
          </div>

          <nav className="footer-col" aria-label="Footer">
            <p className="footer-head">Navigate</p>
            <ul>
              {NAV_LINKS.map((l) => (
                <li key={l.id}>
                  <Link to={`/#${l.id}`}>{l.label}</Link>
                </li>
              ))}
              <li>
                <Link to="/join">Join the batch</Link>
              </li>
            </ul>
          </nav>

          <div className="footer-col">
            <p className="footer-head">Contact</p>
            <ul>
              <li>
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              </li>
              {LEGAL.phone && (
                <li>
                  <a href={`tel:${LEGAL.phone.replace(/\s/g, '')}`}>{LEGAL.phone}</a>
                </li>
              )}
              <li>
                <a href={YOUTUBE_URL} target="_blank" rel="noreferrer">
                  YouTube, @teaminvescom
                </a>
              </li>
              <li>
                <a href={WHATSAPP.url} target="_blank" rel="noreferrer">
                  WhatsApp, {WHATSAPP.display}
                </a>
              </li>
              {LEGAL.address && <li className="footer-muted">{LEGAL.address}</li>}
            </ul>
          </div>

          <div className="footer-col">
            <p className="footer-head">Legal</p>
            <ul>
              {POLICY_LINKS.map((l) => (
                <li key={l.to}>
                  <Link to={l.to}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="footer-disclaimer">
          INVESCOM is an educational membership. Everything shared, including the model portfolio, is for learning and
          is not investment advice or a recommendation to buy or sell any security. Investments in the securities
          market are subject to market risks. Read all related documents carefully before investing.
        </p>

        <div className="footer-base">
          <span>© {YEAR} INVESCOM. All rights reserved.</span>
          <span className="footer-credit">
            <span className="footer-credit-label">Crafted by</span>
            <span className="footer-credit-name">AssignXperts</span>
          </span>
          <button type="button" className="footer-top-btn" onClick={toTop} aria-label="Back to top">
            <Arrow />
          </button>
        </div>
      </div>

      <div className="footer-giant" ref={giantRef} aria-hidden="true">
        <span className="footer-giant-word">INVESCOM</span>
        <span className="footer-giant-word footer-giant-lit">INVESCOM</span>
      </div>
    </footer>
  )
}
