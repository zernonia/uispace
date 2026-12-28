// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { VirtualList } from '@registry/solid/virtual-list'
import { harbourLog } from '../items'

export function Example() {
  const [place, setPlace] = createSignal('')
  return (
    <div data-slot="stack">
      <VirtualList items={harbourLog} show={place()} label={'Harbour log, ten thousand entries'} />
      <div data-slot="controls"><button type="button" onClick={() => setPlace('log-0')}>First</button><button type="button" onClick={() => setPlace('log-4999')}>Entry 5,000</button><button type="button" onClick={() => setPlace('log-9999')}>Last</button></div>
    </div>
  )
}
