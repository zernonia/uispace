/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { SlideToConfirm } from '@registry/react/slide-to-confirm'
import { useLog } from '../../components/react/log'

export function Example() {
  const log = useLog()
  const [now, setNow] = useState('idle')
  return (
    <div className="demo-scene scene-pay">
      <span className="scene-who"><b>Ferry, two bikes</b><small>Saturday, 12:15 from Halden</small></span><strong className="scene-sum">€38.00</strong>
      <div data-slot="stack">
        <SlideToConfirm label={'Slide to pay'} doneLabel={'Paid'} status={now} failedLabel={'Card declined'} onConfirm={(e) => { setNow('pending'); log(`Paid €38.00`) }} />
        <div data-slot="controls"><button type="button" onClick={() => setNow('done')}>It went through</button><button type="button" onClick={() => setNow('failed')}>It failed</button><button type="button" onClick={() => setNow('idle')}>Again</button></div>
      </div>
    </div>
  )
}
