/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { AuthSplit } from '@registry/react/auth-split'
import { useLog } from '../../components/react/log'
import { ledgerApp, authFace } from '../items'

export function Example() {
  const log = useLog()
  return (
    <AuthSplit brand={'Tally'} signinTitle={'Welcome back'} signupTitle={'Start your free month'} signupText={'No card needed.'} providers={['Google', 'Apple']} app={ledgerApp} quote={'I used to spend Friday afternoons chasing invoices. Now I spend them at the pottery wheel.'} author={'Nadia Okafor'} byline={'Founder, Juno Ceramics'} avatar={authFace} onAuthenticate={(e) => log(`${e.mode}: ${e.email}`)} onProvider={(e) => log(`Continue with ${e.provider}`)} />
  )
}
