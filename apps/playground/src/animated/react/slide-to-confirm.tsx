/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { SlideToConfirm } from '@registry/react/slide-to-confirm'
import { useLog } from '../../components/react/log'

export function Example() {
  const log = useLog()
  return (
    <div className="demo-scene scene-pay">
      <span className="scene-who"><b>Ferry, two bikes</b><small>Saturday, 12:15 from Halden</small></span><strong className="scene-sum">€38.00</strong>
      <SlideToConfirm label={'Slide to pay'} doneLabel={'Paid. See you on board'} onConfirm={(e) => log(`Paid €38.00`)} />
    </div>
  )
}
