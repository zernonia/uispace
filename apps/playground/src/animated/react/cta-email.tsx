/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { CtaEmail } from '@registry/react/cta-email'
import { useLog } from '../../components/react/log'

export function Example() {
  const log = useLog()
  return (
    <CtaEmail title={'Be first to try uiverse Pro'} subtitle={'New WebGL scenes and blocks every month. No spam, unsubscribe any time.'} onSubscribe={(e) => log(`Subscribed ${e.email}`)} />
  )
}
