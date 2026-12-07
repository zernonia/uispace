/** @jsxImportSource react */
import { useState } from 'react'
import { NumberTicker } from '@registry/react/number-ticker'
import { money, nextValue } from '../items'

export function Example() {
  const [value, setValue] = useState(1234.5)
  return (
    <div data-slot="stack" className="ticker-demo">
      <NumberTicker value={value} format={money} />
      <div data-slot="controls">
        <button type="button" onClick={() => setValue(nextValue(value))}>Shuffle</button>
      </div>
    </div>
  )
}
