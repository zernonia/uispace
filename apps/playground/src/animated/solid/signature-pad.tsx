// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { SignaturePad } from '@registry/solid/signature-pad'
import { useLog } from '../../components/solid/log'

export function Example() {
  const log = useLog()
  return (
    <SignaturePad onChange={(e) => log(e.empty ? 'Cleared' : 'Signed')} />
  )
}
