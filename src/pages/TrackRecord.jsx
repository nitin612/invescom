import CtaBand from '../components/CtaBand'
import { PageHeader } from '../components/ui'
import { STOCKS } from '../data/site'

export default function TrackRecord() {
  return (
    <>
      <PageHeader
        eyebrow="Track record"
        title="Stock list"
        sub="A selection of companies we have researched and shared with members, each supported by a full investment thesis."
      />

      <section className="section">
        <div className="container">
          <table className="table table-lg">
            <thead>
              <tr>
                <th>#</th>
                <th>Company</th>
                <th>Sector</th>
                <th className="hide-sm">Overview</th>
              </tr>
            </thead>
            <tbody>
              {STOCKS.map((s, i) => (
                <tr key={s.name}>
                  <td className="muted">{i + 1}</td>
                  <td className="strong">{s.name}</td>
                  <td>{s.sector}</td>
                  <td className="hide-sm">{s.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="note">
            Company mentions are for educational purposes only and are not recommendations to buy or sell.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
