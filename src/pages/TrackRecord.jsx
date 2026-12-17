import { ArrowUpRight } from 'lucide-react'
import CtaBand from '../components/CtaBand'
import { LogoMark } from '../components/Logo'
import { PageHeader, Reveal, SectionHeading } from '../components/ui'
import { STOCKS } from '../data/site'

export default function TrackRecord() {
  return (
    <>
      <PageHeader
        eyebrow="Track record"
        title="Ideas we've researched and shared"
        sub="A selection of businesses from our stock list — each backed by a full thesis shared with members."
      />

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Stock list" title="From our research desk" />
          <div className="stock-grid">
            {STOCKS.map((s, i) => (
              <Reveal key={s.name} delay={i * 0.08} className="stock-card">
                <div className="stock-card-top">
                  <span className="stock-index">{String(i + 1).padStart(2, '0')}</span>
                  <ArrowUpRight size={20} className="stock-arrow" />
                </div>
                <span className="stock-sector">{s.sector}</span>
                <h3>{s.name}</h3>
                <p>{s.note}</p>
              </Reveal>
            ))}
            <Reveal delay={STOCKS.length * 0.08} className="stock-card stock-card-cta">
              <LogoMark size={44} />
              <h3>Next idea is for members</h3>
              <p>New ideas and full thesis write-ups are shared inside the membership first.</p>
            </Reveal>
          </div>
          <p className="pg-note">
            Mentions are for educational purposes and are not recommendations to buy or sell. Do your own research.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
