import { Link, Navigate, useLocation } from 'react-router-dom'
import { LEGAL } from '../data/site'
import { POLICIES, POLICY_LINKS } from '../data/policies'

export default function Policy() {
  const slug = useLocation().pathname.replace(/^\/|\/$/g, '')
  const page = POLICIES[slug]
  if (!page) return <Navigate to="/" replace />

  return (
    <section className="doc">
      <div className="wrap doc-grid">
        <aside className="doc-nav" aria-label="Policies">
          <p className="kicker">Policies</p>
          <ul>
            {POLICY_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className={l.to === `/${slug}` ? 'is-current' : ''} aria-current={l.to === `/${slug}` ? 'page' : undefined}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </aside>

        <article className="doc-body">
          <h1 className="doc-title">{page.title}</h1>
          <p className="doc-updated">Last updated {LEGAL.updated}</p>
          <p className="doc-intro">{page.intro}</p>
          {page.sections.map((s) => (
            <section key={s.heading} className="doc-section">
              <h2>{s.heading}</h2>
              {s.body.map((b, i) =>
                typeof b === 'string' ? (
                  <p key={i}>{b}</p>
                ) : (
                  <ul key={i}>
                    {b.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ),
              )}
            </section>
          ))}
          <section className="doc-section">
            <h2>Contact</h2>
            <p>
              {LEGAL.name}
              {LEGAL.address && (
                <>
                  <br />
                  {LEGAL.address}
                </>
              )}
              <br />
              <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a>
              {LEGAL.phone && (
                <>
                  <br />
                  {LEGAL.phone}
                </>
              )}
            </p>
          </section>
        </article>
      </div>
    </section>
  )
}
