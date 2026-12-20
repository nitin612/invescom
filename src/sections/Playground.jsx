import { useId, useMemo, useState } from 'react'
import { formatINR } from '../data/site'
import { allocate } from '../lib/allocate'

// Allocation playground: conviction sets the proportions, the position cap limits any one idea,
// and the cash reserve is held back. Anything the cap cannot place also stays in cash.

const IDEAS = ['Idea A', 'Idea B', 'Idea C', 'Idea D', 'Idea E']
const START = [5, 4, 3, 2, 2]

const CONVICTION_WORDS = ['Out', 'Watching', 'Low', 'Medium', 'High', 'Very high']

function Range({ label, value, min, max, step, onChange, display }) {
  const id = useId()
  const pct = ((value - min) / (max - min)) * 100
  return (
    <div className="range">
      <div className="range-top">
        <label htmlFor={id}>{label}</label>
        <output htmlFor={id} className="num">
          {display(value)}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        style={{ '--p': `${pct}%` }}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  )
}

export default function Playground() {
  const [capital, setCapital] = useState(300000)
  const [cash, setCash] = useState(10)
  const [cap, setCap] = useState(25)
  const [conv, setConv] = useState(START)

  const { weights, cash: cashOut } = useMemo(() => allocate(conv, cash, cap), [conv, cash, cap])
  const rupees = (w) => formatINR(Math.round((capital * w) / 100 / 100) * 100)

  const top = weights.indexOf(Math.max(...weights))
  const capped = weights.filter((w) => Math.abs(w - cap) < 0.01).length
  const extraCash = cashOut - cash

  let story
  if (weights.every((w) => w === 0)) {
    story = 'Every idea is switched off, so everything stays in cash. Sometimes that is the right call.'
  } else {
    story = `${IDEAS[top]} carries the most conviction, so it gets ${Math.round(weights[top])}% of the portfolio.`
    if (capped) story += ` ${capped === 1 ? 'It is' : `${capped} ideas are`} held at your ${cap}% cap, so one mistake cannot sink you.`
    if (extraCash > 0.5)
      story += ` The cap leaves ${Math.round(extraCash)}% unplaced, which waits in cash for a better idea.`
    else if (cash > 0) story += ` ${formatINR(Math.round((capital * cash) / 100))} stays in cash for new opportunities.`
  }

  const setOne = (i) => (v) => setConv((c) => c.map((x, j) => (j === i ? v : x)))

  return (
    <section className="section playground-section" id="playground">
      <div className="wrap">
        <header className="section-head" data-reveal>
          <p className="kicker">Allocation playground</p>
          <h2 className="section-title">
            Size it the way <em>we do.</em>
          </h2>
          <p className="section-lede">
            Picking the business is half the work. Set how sure you are about each idea, then watch a position cap and
            a cash reserve shape the portfolio.
          </p>
        </header>

        <div className="playground" data-reveal>
          <div className="pg-controls">
            <Range
              label="Capital"
              value={capital}
              min={50000}
              max={1000000}
              step={10000}
              onChange={setCapital}
              display={formatINR}
            />
            <Range label="Cash reserve" value={cash} min={0} max={40} step={5} onChange={setCash} display={(v) => `${v}%`} />
            <Range
              label="Largest single position"
              value={cap}
              min={10}
              max={40}
              step={5}
              onChange={setCap}
              display={(v) => `${v}%`}
            />

            <p className="pg-subhead">Conviction in each idea</p>
            {IDEAS.map((name, i) => (
              <Range
                key={name}
                label={name}
                value={conv[i]}
                min={0}
                max={5}
                step={1}
                onChange={setOne(i)}
                display={(v) => CONVICTION_WORDS[v]}
              />
            ))}
          </div>

          <div className="pg-result">
            <p className="pg-total">
              <span className="pg-total-label">Portfolio</span>
              <span className="num">{formatINR(capital)}</span>
            </p>

            <div className="pg-bar" role="img" aria-label="Portfolio split by idea and cash">
              {weights.map((w, i) => (
                <span key={IDEAS[i]} className={`pg-seg pg-seg-${i}`} style={{ flexBasis: `${w}%` }}>
                  {w >= 8 && <span>{IDEAS[i].slice(-1)}</span>}
                </span>
              ))}
              <span className="pg-seg pg-seg-cash" style={{ flexBasis: `${cashOut}%` }}>
                {cashOut >= 8 && <span>Cash</span>}
              </span>
            </div>

            <table className="pg-table">
              <thead>
                <tr>
                  <th scope="col">Idea</th>
                  <th scope="col">Weight</th>
                  <th scope="col">Amount</th>
                </tr>
              </thead>
              <tbody>
                {weights.map((w, i) => (
                  <tr key={IDEAS[i]} className={w === 0 ? 'is-out' : ''}>
                    <td>
                      <span className={`pg-dot pg-seg-${i}`} aria-hidden="true" />
                      {IDEAS[i]}
                    </td>
                    <td className="num">{w.toFixed(1)}%</td>
                    <td className="num">{rupees(w)}</td>
                  </tr>
                ))}
                <tr className="pg-cash-row">
                  <td>
                    <span className="pg-dot pg-seg-cash" aria-hidden="true" />
                    Cash
                  </td>
                  <td className="num">{cashOut.toFixed(1)}%</td>
                  <td className="num">{rupees(cashOut)}</td>
                </tr>
              </tbody>
            </table>

            <p className="pg-story" aria-live="polite">
              {story}
            </p>
            <p className="pg-foot">An illustration of a sizing method. Not a recommendation for any security.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
