/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { BlossomPicker } from '@registry/react/blossom-picker'
import { useLog } from '../../components/react/log'

export function Example() {
  const log = useLog()
  return (
    <BlossomPicker closed={true} onChange={(e) => log(`${e.hex} (petal ${e.index}, shade ${e.shade})`)} />
  )
}
