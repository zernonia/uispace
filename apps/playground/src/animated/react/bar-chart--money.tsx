/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { BarChart } from '@registry/react/bar-chart'
import { monthly, shuffle } from '../items'

export function Example() {
  const [data, setData] = useState(monthly)
  return (
    <div data-slot="stack">
      <BarChart data={data} format={{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }} />
      <div data-slot="controls"><button type="button" onClick={() => setData(shuffle(data))}>New data</button></div>
    </div>
  )
}
