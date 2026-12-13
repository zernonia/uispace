// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { StatusPage } from '@registry/solid/status-page'
import { useLog } from '../../components/solid/log'
import { statusComponents, incidents } from '../items'

export function Example() {
  const log = useLog()
  return (
    <StatusPage brand={'uispace'} components={statusComponents} incidents={incidents} onSubscribe={(e) => log('Subscribed')} />
  )
}
