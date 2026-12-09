/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { StatusPage } from '@registry/react/status-page'
import { useLog } from '../../components/react/log'
import { statusComponents, incidents } from '../items'

export function Example() {
  const log = useLog()
  return (
    <StatusPage brand={'uiverse'} components={statusComponents} incidents={incidents} onSubscribe={(e) => log('Subscribed')} />
  )
}
