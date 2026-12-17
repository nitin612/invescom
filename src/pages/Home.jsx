import { ButtonLink, SectionHeading, TextLink, YoutubeIcon } from '../components/ui'
import { FaqList, MentorCard, PricingCard } from '../components/blocks'
import { APPROACH_POINTS, FAQS, MENTORS, OFFERINGS, PRICE, STOCKS, YOUTUBE_URL } from '../data/site'

const AT_A_GLANCE = [
  ['Format', 'Model portfolio built live'],
  ['Mentors', 'Mayank (Oxford MBA), Vinayak (IIM Indore)'],
  ['Live course', 'First month of membership'],
  ['Q&A', 'Weekly live session'],
  ['Market updates', 'Exclusive daily dashboard'],
  ['Fee', `₹${PRICE.intro} first year, ₹${PRICE.renewal}/year thereafter`],
]

function Hero() {
  return (
    <section className="hero">
      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="eyebrow">Learn by doing</p>
          <h1>Become an independent investor.</h1>
          <p className="hero-sub">
            INVESCOM is the only membership where we build a portfolio from scratch. Each idea, thesis and allocation
            decision is explained as it is made, so you learn to invest on your own.
          </p>
          <div className="hero-actions">
            <ButtonLink to="/contact?intent=join">Join the next batch</ButtonLink>
            <ButtonLink to="/model-portfolio" variant="outline">
              How it works
            </ButtonLink>
          </div>
        </div>

        <aside className="glance">
          <h2>Membership at a glance</h2>
          <dl>
            {AT_A_GLANCE.map(([k, v]) => (
              <div key={k} className="glance-row">
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <TextLink to="/membership">View membership details</TextLink>
        </aside>
      </div>
    </section>
  )
}

function Mentors() {
  return (
    <section className="section" id="team">
      <div className="container team">
        <div className="team-intro">
          <SectionHeading eyebrow="Who you'll be working with" title="Learn directly from the people managing the portfolio" />
          <p className="body-lg">
            The only membership where we build a portfolio from scratch, in front of you. You learn from the mentors
            making the decisions.
          </p>
          <TextLink to="/mentors">About the mentors</TextLink>
        </div>
        {MENTORS.map((m) => (
          <MentorCard key={m.slug} mentor={m} detailed />
        ))}
      </div>
    </section>
  )
}

function Approach() {
  return (
    <section className="section section-alt" id="approach">
      <div className="container split">
        <div>
          <SectionHeading eyebrow="The novel approach" title="Model Portfolio" />
          <p className="body-lg">
            Most programmes teach what a good company looks like. We also show what to do with the capital: how much to
            allocate, when, and why.
          </p>
        </div>
        <ol className="numbered">
          {APPROACH_POINTS.map((p, i) => (
            <li key={p.title}>
              <span className="numbered-n">{i + 1}</span>
              <div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function StocksAndOffering() {
  return (
    <section className="section" id="track-record">
      <div className="container two-col">
        <div>
          <SectionHeading eyebrow="Track record" title="Stock list" />
          <table className="table">
            <thead>
              <tr>
                <th>Company</th>
                <th>Sector</th>
              </tr>
            </thead>
            <tbody>
              {STOCKS.map((s) => (
                <tr key={s.name}>
                  <td className="strong">{s.name}</td>
                  <td>{s.sector}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <TextLink to="/track-record">View track record</TextLink>
        </div>

        <div id="offering">
          <SectionHeading eyebrow="Offering" title="What members receive" />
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
    <section className="section section-alt" id="join">
      <div className="container split">
        <div>
          <SectionHeading eyebrow="Join" title="Join us today" />
          <p className="body-lg">
            One membership with everything included. Join at the introductory fee and follow the portfolio from the
            first day of your batch.
          </p>
          <a href={YOUTUBE_URL} target="_blank" rel="noreferrer" className="yt-link">
            <YoutubeIcon size={22} />
            <span>
              Not sure yet? See how we think on <strong>YouTube @teaminvescom</strong>
            </span>
          </a>
        </div>
        <PricingCard />
      </div>
    </section>
  )
}

function Faq() {
  return (
    <section className="section" id="faqs">
      <div className="container split">
        <div>
          <SectionHeading eyebrow="FAQs" title="Have a question?" />
          <p className="body-lg">If your question is not answered here, write to us and we will respond.</p>
          <TextLink to="/contact">Contact us</TextLink>
        </div>
        <FaqList items={FAQS.slice(0, 5)} />
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Mentors />
      <Approach />
      <StocksAndOffering />
      <Join />
      <Faq />
    </>
  )
}
