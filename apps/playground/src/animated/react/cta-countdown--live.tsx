/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { CtaCountdown } from '@registry/react/cta-countdown'
import { useLog } from '../../components/react/log'

export function Example() {
  const log = useLog()
  return (
    <CtaCountdown title={'uispace 2.0 launches soon'} subtitle={'Forty new blocks and a page builder. Get a reminder when it’s out.'} until={'2026-01-01'} button={'See what’s new'} onAction={(e) => log(e.live ? 'Open the launch' : 'Reminder set')} />
  )
}
