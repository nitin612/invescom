import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Arrow from './Arrow'
import { Wordmark } from './Logo'
import { CONTACT_EMAIL, NAV_LINKS, PRICE, WHATSAPP, YOUTUBE_URL, formatINR } from '../data/site'

export default function Header({ compact = false }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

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
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className={`site-header ${scrolled || compact ? 'is-solid' : ''} ${open ? 'is-open' : ''}`}>
      <div className="wrap header-row">
        <Link to="/" className="header-brand" onClick={close} aria-label="INVESCOM home">
          <Wordmark light={open} />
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
              onClick={() => setOpen((v) => !v)}
            >
              <span className="menu-word" aria-hidden="true">
                {open ? 'Close' : 'Menu'}
              </span>
              <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
              <span className="menu-icon" aria-hidden="true">
                <span />
                <span />
              </span>
            </button>
          )}
        </div>
      </div>

      {!compact && (
        <div id="mobile-menu" className="mobile-menu" hidden={!open}>
          <div className="wrap mobile-menu-inner">
            <nav aria-label="Sections">
              <ol className="mobile-links">
                {NAV_LINKS.map((l, i) => (
                  <li key={l.id} style={{ '--i': i }}>
                    <a href={`#${l.id}`} onClick={close}>
                      <span className="mobile-n num">{String(i + 1).padStart(2, '0')}</span>
                      <span className="mobile-label">{l.label}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="mobile-foot" style={{ '--i': NAV_LINKS.length }}>
              <div className="mobile-price">
                <span className="num">{formatINR(PRICE.intro)}</span>
                <span>first year, introductory</span>
              </div>
              <Link to="/join" className="btn-join btn-join-light" onClick={close}>
                <span className="btn-join-label">Join the batch</span>
                <span className="btn-join-cap" aria-hidden="true">
                  <Arrow />
                </span>
              </Link>
              <p className="mobile-contact">
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
                <a href={WHATSAPP.url} target="_blank" rel="noreferrer">
                  WhatsApp
                </a>
                <a href={YOUTUBE_URL} target="_blank" rel="noreferrer">
                  YouTube
                </a>
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
