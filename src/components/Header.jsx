import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Arrow from './Arrow'
import { MailIcon, WhatsAppIcon, YouTubeIcon } from './Icons'
import { LogoMark, Tick, Wordmark } from './Logo'
import { CONTACT_EMAIL, NAV_LINKS, PRICE, WHATSAPP, YOUTUBE_URL, formatINR } from '../data/site'

// The section the visitor is currently reading, so the menu can mark it.
function currentSection() {
  const line = window.innerHeight * 0.4
  let current = null
  for (const l of NAV_LINKS) {
    const el = document.getElementById(l.id)
    if (el && el.getBoundingClientRect().top < line) current = l.id
  }
  return current
}

export default function Header({ compact = false }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [here, setHere] = useState(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the menu if the screen grows past the mobile layout, so the page is never left locked.
  useEffect(() => {
    const wide = window.matchMedia('(min-width: 981px)')
    const onChange = (e) => e.matches && setOpen(false)
    wide.addEventListener('change', onChange)
    return () => wide.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const toggle = () => {
    if (!open) setHere(currentSection())
    setOpen((v) => !v)
  }
  const close = () => setOpen(false)

  return (
    <header className={`site-header ${scrolled || compact ? 'is-solid' : ''} ${open ? 'is-open' : ''}`}>
      <div className="wrap header-row">
        <Link to="/" className="header-brand" onClick={close} aria-label="INVESCOM home">
          <Wordmark />
        </Link>

        {!compact && (
          <nav className="header-nav" aria-label="Sections">
            {NAV_LINKS.map((l) => (
              <a key={l.id} href={`#${l.id}`}>
                {l.label}
              </a>
            ))}
          </nav>
        )}

        <div className="header-end">
          {compact ? (
            <Link to="/" className="link-quiet">
              Back to site
            </Link>
          ) : (
            <Link to="/join" className="btn-join header-join">
              <span className="btn-join-label">Join the batch</span>
              <span className="btn-join-cap" aria-hidden="true">
                <Arrow />
              </span>
            </Link>
          )}
          {!compact && (
            <button
              type="button"
              className="menu-toggle"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={toggle}
            >
              <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
              <span className="menu-icon" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </button>
          )}
        </div>
      </div>

      {!compact && (
        <div id="mobile-menu" className="mobile-menu" hidden={!open}>
          <LogoMark size={420} className="mobile-watermark" />
          <div className="wrap mobile-menu-inner">
            <p className="mobile-kicker">
              <Tick /> Explore the membership
            </p>

            <nav aria-label="Sections">
              <ol className="mobile-links">
                {NAV_LINKS.map((l, i) => (
                  <li key={l.id} style={{ '--i': i }}>
                    <a
                      href={`#${l.id}`}
                      onClick={close}
                      aria-current={here === l.id ? 'location' : undefined}
                    >
                      <span className="mobile-n num">{String(i + 1).padStart(2, '0')}</span>
                      <span className="mobile-text">
                        <span className="mobile-label">{l.label}</span>
                        <span className="mobile-hint">{here === l.id ? 'You are here' : l.hint}</span>
                      </span>
                      <span className="mobile-go" aria-hidden="true">
                        <Arrow />
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="mobile-foot" style={{ '--i': NAV_LINKS.length }}>
              <div className="mobile-card">
                <div className="mobile-card-top">
                  <p className="mobile-card-kicker">Next batch</p>
                  <p className="mobile-price">
                    <span className="num">{formatINR(PRICE.intro)}</span>
                    <span>first year</span>
                  </p>
                </div>
                <Link to="/join" className="btn-join btn-join-light" onClick={close}>
                  <span className="btn-join-label">Join the batch</span>
                  <span className="btn-join-cap" aria-hidden="true">
                    <Arrow />
                  </span>
                </Link>
              </div>

              <ul className="mobile-contact">
                <li>
                  <a href={`mailto:${CONTACT_EMAIL}`}>
                    <MailIcon />
                    Email
                  </a>
                </li>
                <li>
                  <a href={WHATSAPP.url} target="_blank" rel="noreferrer">
                    <WhatsAppIcon />
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a href={YOUTUBE_URL} target="_blank" rel="noreferrer">
                    <YouTubeIcon />
                    YouTube
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
