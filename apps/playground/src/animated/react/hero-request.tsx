/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { HeroRequest } from '@registry/react/hero-request'
import { useLog } from '../../components/react/log'
import { requestSamples, requestCases } from '../items'

export function Example() {
  const log = useLog()
  return (
    <HeroRequest heading={'Send it once. It arrives.'} subheading={'One endpoint for WhatsApp, SMS, email and push. If one channel can’t reach someone, the next one does.'} primary={'Get API keys'} secondary={'Read the docs'} note={'1,000 messages free every month. No card.'} samples={requestSamples} cases={requestCases} sender={'Corner Bakery'} message={'Your order is ready. Show 4829 at the counter.'} onAction={(e) => log(`Clicked ${e.action}`)} onSend={(e) => log(`Sent to ${e.id}`)} />
  )
}
