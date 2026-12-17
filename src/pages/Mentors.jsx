import CtaBand from '../components/CtaBand'
import { PageHeader, SectionHeading } from '../components/ui'
import { MENTORS } from '../data/site'

const PRINCIPLES = [
  ['Transparency', 'Members see the idea, the thesis, the position size and every subsequent update.'],
  ['Process over prediction', 'We teach a repeatable way to analyse businesses rather than a list of stocks.'],
  ['Real capital', 'The model portfolio uses real money, so every decision carries real weight.'],
]

export default function Mentors() {
  return (
    <>
      <PageHeader
        eyebrow="Who you'll be working with"
        title="The mentors"
        sub="INVESCOM is run by two investors who build the model portfolio and teach the process behind it."
      />

      <section className="section">
        <div className="container">
          {MENTORS.map((m) => (
            <article key={m.slug} className="profile">
              <div className="mentor-photo profile-photo" aria-label={`Photo of ${m.name}`}>
                <span>{m.initials}</span>
              </div>
              <div>
                <p className="eyebrow">{m.role}</p>
                <h2>{m.name}</h2>
                <p className="profile-cred">{m.credential}</p>
                <p className="body-lg">{m.bio}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <SectionHeading eyebrow="How we work" title="Our principles" />
          <div className="three-col">
            {PRINCIPLES.map(([title, text]) => (
              <div key={title} className="principle">
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
