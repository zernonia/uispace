/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ApiKey } from '@registry/react/api-key'
import { useLog } from '../../components/react/log'

export function Example() {
  const log = useLog()
  return (
    <ApiKey value={'sk_live_51Hq8Xk2mVZr7TbN4cWp9eLdQ'} name={'Production key'} created={'Created 12 Mar 2026 · used 2 minutes ago'} onRotate={(e) => log('Rolled a new key')} onCopy={(e) => log('Copied the key')} />
  )
}
