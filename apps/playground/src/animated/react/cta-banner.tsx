/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { CtaBanner } from '@registry/react/cta-banner'
import { useLog } from '../../components/react/log'

export function Example() {
  const log = useLog()
  return (
    <CtaBanner title={'Ship motion you’re proud of'} subtitle={'Start with the open components today. Upgrade to Pro when you want the WebGL scenes.'} primary={'Start building'} secondary={'Talk to us'} onAction={(e) => log(`Clicked ${e.action}`)} />
  )
}
