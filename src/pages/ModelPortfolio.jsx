import CtaBand from '../components/CtaBand'
import { PageHeader, SectionHeading } from '../components/ui'
import { APPROACH_POINTS, JOURNEY } from '../data/site'

export default function ModelPortfolio() {
  return (
    <>
      <PageHeader
        eyebrow="Learn by doing"
        title="The novel approach: Model Portfolio"
        sub="The only membership with a model portfolio built from scratch in front of members. You learn what to buy, how much to allocate, and why."
      />

      <section className="section">
        <div className="container split">
          <SectionHeading eyebrow="How it works" title="Five principles behind every batch" />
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

      <section className="section section-alt">
        <div className="container">
          <SectionHeading eyebrow="Structure" title="How a batch runs" />
          <table className="table table-lg">
            <thead>
              <tr>
                <th>When</th>
                <th>What happens</th>
                <th className="hide-sm">Details</th>
              </tr>
            </thead>
            <tbody>
              {JOURNEY.map((j) => (
                <tr key={j.title}>
                  <td className="nowrap muted">{j.when}</td>
                  <td className="strong">{j.title}</td>
                  <td className="hide-sm">{j.text}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
