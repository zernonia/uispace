/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Clipboard } from '@registry/react/clipboard'
import { useLog } from '../../components/react/log'

export function Example() {
  const log = useLog()
  return (
    <Clipboard value={'sk_live_7Q2K91XPv3'} onCopied={(e) => log('Key copied')} />
  )
}
