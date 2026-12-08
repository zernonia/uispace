// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { Spinner } from '@registry/solid/spinner'

export function Example() {
  const [size, setSize] = createSignal('md')
  return (
    <div data-slot="stack">
      <Spinner size={size()} />
      <div data-slot="controls"><button type="button" onClick={() => setSize(size() === 'sm' ? 'md' : size() === 'md' ? 'lg' : 'sm')}>Size</button></div>
    </div>
  )
}
