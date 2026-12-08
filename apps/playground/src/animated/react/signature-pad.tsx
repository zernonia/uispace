/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { SignaturePad } from '@registry/react/signature-pad'
import { useLog } from '../../components/react/log'

export function Example() {
  const log = useLog()
  return (
    <SignaturePad onChange={(e) => log(e.empty ? 'Cleared' : 'Signed')} />
  )
}
