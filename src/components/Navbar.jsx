import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { Logo } from './Logo'
import { NAV_LINKS } from '../data/site'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  // Menu state is tied to the route it was opened on, so navigating closes it
  const [openOn, setOpenOn] = useState(null)
  const open = openOn === pathname
  const setOpen = (v) => setOpenOn(v ? pathname : null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const solid = scrolled || open

  return (
    <header className={`navbar ${solid ? 'is-solid' : ''}`}>
      <div className="container navbar-inner">
        <Link to="/" aria-label="INVESCOM home">
          <Logo size={38} light={!solid} />
        </Link>

        <nav className="nav-desktop">
          {NAV_LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="nav-actions">
          <Link to="/contact" className="nav-link nav-contact">
            Contact
          </Link>
          <Link to="/membership#join" className="btn btn-primary btn-sm">
            Join Now
          </Link>
          <button className="nav-toggle" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            className="nav-mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="container">
              {[...NAV_LINKS, { to: '/contact', label: 'Contact' }].map((l) => (
                <NavLink key={l.to} to={l.to} className="nav-mobile-link">
                  {l.label}
                </NavLink>
              ))}
              <Link to="/membership#join" className="btn btn-primary nav-mobile-cta">
                Join Now — ₹9,999
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
