/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { HeroApp } from '@registry/react/hero-app'
import { useLog } from '../../components/react/log'
import { phoneScreens } from '../items'

export function Example() {
  const log = useLog()
  return (
    <HeroApp heading={'Your money, finally in one place'} subheading={'Every account, card and goal on one screen, with a nudge before a bill lands. Free for your first year.'} screens={phoneScreens} rating={'4.9 from 12,000 ratings'} onStore={(e) => log(`Opened the ${e.store} store`)} />
  )
}
