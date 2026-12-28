// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { SlideToConfirm } from '@registry/solid/slide-to-confirm'
import { useLog } from '../../components/solid/log'

export function Example() {
  const log = useLog()
  const [now, setNow] = createSignal('idle')
  return (
    <div class="demo-scene scene-pay">
      <span class="scene-who"><b>Ferry, two bikes</b><small>Saturday, 12:15 from Halden</small></span><strong class="scene-sum">€38.00</strong>
      <div data-slot="stack">
        <SlideToConfirm label={'Slide to pay'} doneLabel={'Paid'} status={now()} failedLabel={'Card declined'} onConfirm={(e) => { setNow('pending'); log(`Paid €38.00`) }} />
        <div data-slot="controls"><button type="button" onClick={() => setNow('done')}>It went through</button><button type="button" onClick={() => setNow('failed')}>It failed</button><button type="button" onClick={() => setNow('idle')}>Again</button></div>
      </div>
    </div>
  )
}
