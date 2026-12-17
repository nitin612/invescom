import { Link } from 'react-router-dom'
import { Mail } from 'lucide-react'
import { Logo } from './Logo'
import { YoutubeIcon } from './ui'
import { CONTACT_EMAIL, NAV_LINKS, YOUTUBE_URL } from '../data/site'

const YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Logo size={40} light />
            <p>
              The only membership where we build a portfolio from scratch — right in front of you. Learn by doing.
              Become independent.
            </p>
            <div className="footer-social">
              <a href={YOUTUBE_URL} target="_blank" rel="noreferrer" aria-label="YouTube">
                <YoutubeIcon size={20} />
              </a>
              <a href={`mailto:${CONTACT_EMAIL}`} aria-label="Email">
                <Mail size={20} />
              </a>
            </div>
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
            <h4>Membership</h4>
            <Link to="/membership#join">Join Now</Link>
            <Link to="/contact">Contact Us</Link>
            <a href={YOUTUBE_URL} target="_blank" rel="noreferrer">
              YouTube Channel
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="disclaimer">
            Disclaimer: All content shared by INVESCOM is for educational purposes only and does not constitute
            investment advice or a recommendation to buy or sell any security. Investments in securities markets are
            subject to market risks; read all related documents carefully. Past performance is not indicative of future
            returns.
          </p>
          <p className="copyright">© {YEAR} INVESCOM. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
