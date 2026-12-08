/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { HeroProduct } from '@registry/react/hero-product'
import { useLog } from '../../components/react/log'
import { ledgerApp } from '../items'

export function Example() {
  const log = useLog()
  return (
    <HeroProduct badge={'Invoices now chase themselves'} title={'Get paid before the coffee gets cold'} highlight={'coffee gets cold'} subtitle={'Tally sends the invoice, nudges the client on day three and reconciles the payment, so the studio can get back to the work.'} primary={'Start a free month'} secondary={'See it in 90 seconds'} note={'No card. Cancel by deleting your account.'} app={ledgerApp} onAction={(e) => log(`Clicked ${e.action}`)} />
  )
}
