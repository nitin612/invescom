// Conviction sets the proportions, `capPct` limits any single idea, and `cashPct` is held back.
// Whatever the cap prevents from being placed stays in cash. Returns weights in percent.
export function allocate(convictions, cashPct, capPct) {
  const weights = convictions.map(() => 0)
  let remaining = 100 - cashPct
  let active = convictions.map((c, i) => (c > 0 ? i : -1)).filter((i) => i >= 0)

  while (active.length && remaining > 0.0001) {
    const total = active.reduce((sum, i) => sum + convictions[i], 0)
    const over = active.filter((i) => (remaining * convictions[i]) / total > capPct + 1e-9)
    if (!over.length) {
      active.forEach((i) => (weights[i] = (remaining * convictions[i]) / total))
      remaining = 0
      break
    }
    over.forEach((i) => {
      weights[i] = capPct
      remaining -= capPct
    })
    active = active.filter((i) => !over.includes(i))
  }

  const invested = weights.reduce((a, b) => a + b, 0)
  return { weights, cash: 100 - invested }
}
