import { createSignal } from 'solid-js'
import { NumberTicker } from '@registry/solid/number-ticker'
import { money, nextValue } from '../items'

export function Example() {
  const [value, setValue] = createSignal(1234.5)
  return (
    <div data-slot="stack" class="ticker-demo">
      <NumberTicker value={value()} format={money} />
      <div data-slot="controls">
        <button type="button" onClick={() => setValue(nextValue(value()))}>Shuffle</button>
      </div>
    </div>
  )
}
