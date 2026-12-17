import { Link } from 'react-router-dom'
import { Logo } from './Logo'
import { CONTACT_EMAIL, NAV_LINKS, YOUTUBE_URL } from '../data/site'

const YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Logo size={34} light />
            <p>An equity research membership built around a model portfolio.</p>
          </div>

          <div className="footer-col">
            <h4>Explore</h4>
            {NAV_LINKS.map((l) => (
              <Link key={l.to} to={l.to}>
                {l.label}
              </Link>
            ))}
          </div>

          <div className="footer-col">
            <h4>Contact</h4>
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            <a href={YOUTUBE_URL} target="_blank" rel="noreferrer">
              YouTube: @teaminvescom
            </a>
            <Link to="/contact">Contact form</Link>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="disclaimer">
            Disclaimer: Content shared by INVESCOM is for educational purposes only and does not constitute investment
            advice or a recommendation to buy or sell any security. Investments in securities markets are subject to
            market risks. Read all related documents carefully before investing. Past performance is not indicative of
            future returns.
          </p>
          <p className="copyright">© {YEAR} INVESCOM. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
