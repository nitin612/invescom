import { useState } from 'react'
import { Link } from 'react-router-dom'
import Arrow from '../components/Arrow'
import { LogoMark } from '../components/Logo'

// A sample research note in the format members receive. The company and the figures are hidden on purpose:
// this shows the structure of the work, not a recommendation.

const PARTS = [
  {
    key: 'thesis',
    title: 'The thesis, in one line',
    text: 'If we cannot say why we own it in a sentence, we do not own it.',
  },
  {
    key: 'triggers',
    title: 'Why now',
    text: 'The specific events we expect over the next few quarters, so you know what to watch.',
  },
  {
    key: 'wrong',
    title: 'What would prove us wrong',
    text: 'Written before we buy. If one of these happens, we revisit the position, not the story.',
  },
  {
    key: 'sizing',
    title: 'How much, and why',
    text: 'The starting size, the conditions to add, and the point where we would trim.',
  },
]

function Redact({ w = 6 }) {
  return (
    <span className="redact" style={{ '--w': `${w}ch` }} aria-hidden="true">
      {'x'.repeat(w)}
    </span>
  )
}

function Hidden({ children }) {
  return (
    <span className="hidden-fig" aria-hidden="true">
      {children}
    </span>
  )
}

export default function ThesisPreview() {
  const [active, setActive] = useState(null)
  const on = (key) => (active === key ? 'is-lit' : active ? 'is-dim' : '')

  return (
    <section className="section note-section" id="inside">
      <div className="wrap">
        <header className="section-head" data-reveal>
          <p className="kicker">What members receive</p>
          <h2 className="section-title">
            A page from <em>the inside.</em>
          </h2>
          <p className="section-lede">
            Every position in the model portfolio comes with a note like this one. Same structure, every time, so you
            learn the method and not just the name.
          </p>
        </header>

        <div className="note-grid">
          <div className="note-stack" data-reveal>
            <article className="note" aria-label="Sample research note, company and figures hidden">
              <header className="note-top">
                <span className="note-brand">
                  <LogoMark size={22} /> INVESCOM Research Note
                </span>
                <span className="note-no num">No. 014 · Members only</span>
              </header>

              <div className="note-company">
                <p className="note-name">
                  <Redact w={9} /> Ltd
                </p>
                <p className="note-sector">Electrical equipment · Small cap</p>
              </div>

              <dl className="note-figs">
                <div>
                  <dt>Market cap</dt>
                  <dd className="num">
                    ₹<Hidden>2,140</Hidden> Cr
                  </dd>
                </div>
                <div>
                  <dt>ROCE</dt>
                  <dd className="num">
                    <Hidden>27</Hidden>%
                  </dd>
                </div>
                <div>
                  <dt>Revenue, 3 yr CAGR</dt>
                  <dd className="num">
                    <Hidden>31</Hidden>%
                  </dd>
                </div>
              </dl>

              <div className={`note-block ${on('thesis')}`}>
                <p className="note-label">
                  <span className="note-n">1</span> Thesis
                </p>
                <p className="note-thesis">
                  A niche supplier moving from one large customer to a wider base, just as its end market enters a
                  multi year spending cycle.
                </p>
              </div>

              <div className={`note-block ${on('triggers')}`}>
                <p className="note-label">
                  <span className="note-n">2</span> Why now
                </p>
                <ul className="note-list">
                  <li>New capacity is complete within two quarters.</li>
                  <li>
                    Order book covers <Hidden>18</Hidden> months of revenue.
                  </li>
                  <li>Two new export customers in qualification.</li>
                </ul>
              </div>

              <div className={`note-block ${on('wrong')}`}>
                <p className="note-label">
                  <span className="note-n">3</span> What would prove us wrong
                </p>
                <ul className="note-list">
                  <li>Customer concentration does not come down.</li>
                  <li>Margins slip while the new capacity ramps up.</li>
                </ul>
              </div>

              <div className={`note-block ${on('sizing')}`}>
                <p className="note-label">
                  <span className="note-n">4</span> Position
                </p>
                <p className="note-size">
                  Starter position at <Hidden>4</Hidden>% of the portfolio. Add on evidence, not on price.
                </p>
              </div>

              <footer className="note-foot">Sample format. Company name and figures are hidden. Not a recommendation.</footer>
            </article>
          </div>

          <div className="note-side" data-reveal>
            <ol className="note-parts" onMouseLeave={() => setActive(null)}>
              {PARTS.map((p, i) => (
                <li key={p.key}>
                  <button
                    type="button"
                    className={`note-part ${active === p.key ? 'is-active' : ''}`}
                    onMouseEnter={() => setActive(p.key)}
                    onFocus={() => setActive(p.key)}
                    onBlur={() => setActive(null)}
                    onClick={() => setActive(active === p.key ? null : p.key)}
                  >
                    <span className="note-part-n num">{i + 1}</span>
                    <span>
                      <span className="note-part-title">{p.title}</span>
                      <span className="note-part-text">{p.text}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ol>
            <Link to="/join" className="btn btn-ink">
              Get the full notes <Arrow />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
