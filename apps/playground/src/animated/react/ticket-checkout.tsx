/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { TicketCheckout } from '@registry/react/ticket-checkout'
import { useLog } from '../../components/react/log'

export function Example() {
  const log = useLog()
  return (
    <TicketCheckout heading={'Get your ticket'} subheading={'Your card fills in as you type.'} event={'Motion Meetup Lisbon'} date={'Fri 23 Jan · 19:00'} venue={'LX Factory, Lisbon'} price={24} currency={'EUR'} seat={'GA · Row 4'} onPay={(e) => log(`Paid ${e.total} as ${e.name}`)} />
  )
}
