import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { Logo } from './Logo'
import { NAV_LINKS } from '../data/site'

export default function Navbar() {
  const { pathname } = useLocation()
  // Menu state is tied to the route it was opened on, so navigating closes it
  const [openOn, setOpenOn] = useState(null)
  const open = openOn === pathname

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" aria-label="INVESCOM home">
          <Logo size={34} />
        </Link>

        <nav className="nav-desktop">
          {NAV_LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} className="nav-link">
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="nav-actions">
          <Link to="/contact?intent=join" className="btn btn-primary btn-sm">
            Join
          </Link>
          <button
            className="nav-toggle"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpenOn(open ? null : pathname)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="nav-mobile">
          <div className="container">
            {[...NAV_LINKS, { to: '/contact', label: 'Contact' }].map((l) => (
              <NavLink key={l.to} to={l.to} className="nav-mobile-link">
                {l.label}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}
