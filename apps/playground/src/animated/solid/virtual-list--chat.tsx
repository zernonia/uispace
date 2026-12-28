// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { VirtualList } from '@registry/solid/virtual-list'
import { harbourLog, deckChat, oneMore } from '../items'

export function Example() {
  const [said, setSaid] = createSignal(deckChat)
  return (
    <div data-slot="stack">
      <VirtualList items={said()} label={'Deck radio'} follow={true} />
      <div data-slot="controls"><button type="button" onClick={() => setSaid(oneMore(said()))}>New message</button></div>
    </div>
  )
}
