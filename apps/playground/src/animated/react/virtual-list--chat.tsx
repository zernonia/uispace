/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { VirtualList } from '@registry/react/virtual-list'
import { harbourLog, deckChat, oneMore } from '../items'

export function Example() {
  const [said, setSaid] = useState(deckChat)
  return (
    <div data-slot="stack">
      <VirtualList items={said} label={'Deck radio'} follow={true} />
      <div data-slot="controls"><button type="button" onClick={() => setSaid(oneMore(said))}>New message</button></div>
    </div>
  )
}
