/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ApiExplorer } from '@registry/react/api-explorer'
import { useLog } from '../../components/react/log'
import { endpoints } from '../items'

export function Example() {
  const log = useLog()
  return (
    <ApiExplorer heading={'Try the API'} subheading={'Real requests, fake data.'} endpoints={endpoints} onSend={(e) => log(`Sent ${e.id}`)} />
  )
}
