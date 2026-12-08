/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { CookieConsent } from '@registry/react/cookie-consent'
import { useLog } from '../../components/react/log'
import { cookieKinds } from '../items'

export function Example() {
  const log = useLog()
  return (
    <CookieConsent title={'We use cookies'} text={'Some keep the site working; others help us understand what people use. You choose which.'} kinds={cookieKinds} onDecide={(e) => log(`Accepted ${e.accepted.join(", ") || "none"}`)} />
  )
}
