import { createSignal, For } from 'solid-js'
import { Sheet } from '@registry/solid/sheet'
import { useLog } from '../../components/solid/log'
import { SNAPS, tracks, snapName } from '../items'

export function Example() {
  const log = useLog()
  const [snap, setSnap] = createSignal(0)
  return (
    <div class="sheet-demo">
      <div data-slot="controls">
        <button type="button" onClick={() => setSnap(1)}>Open</button>
        <button type="button" onClick={() => setSnap(2)}>Full</button>
      </div>
      <Sheet snaps={SNAPS} snap={snap()} onSnapChange={(e) => { setSnap(e.snap); log(snapName(e.snap)) }}>
        <h3>Up next</h3>
        <ul class="sheet-rows"><For each={tracks}>{(t) => <li><img src={t.image} alt="" /><b>{t.title}</b><small>{t.artist}</small></li>}</For></ul>
      </Sheet>
    </div>
  )
}
