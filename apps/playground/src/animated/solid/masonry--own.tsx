// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { Masonry } from '@registry/solid/masonry'
import { tripWall, shuffled, wallOf, guestbook, bookOrder } from '../items'

export function Example() {
  const [pack, setPack] = createSignal('level')
  return (
    <div data-slot="stack">
      <Masonry items={guestbook} columnWidth={180} maxColumns={3} gap={12} label={'Guestbook'} pack={pack()} renderItem={(item) => (<><blockquote class="wall-quote"><p>{item.text}</p><cite>{item.meta}</cite></blockquote></>)} />
      <div data-slot="controls"><button type="button" onClick={() => setPack(bookOrder(pack()))}>Level or in order</button></div>
    </div>
  )
}
