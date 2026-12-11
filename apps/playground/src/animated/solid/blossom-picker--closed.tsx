// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { BlossomPicker } from '@registry/solid/blossom-picker'
import { useLog } from '../../components/solid/log'

export function Example() {
  const log = useLog()
  return (
    <BlossomPicker closed={true} onChange={(e) => log(`${e.hex} (petal ${e.index}, shade ${e.shade})`)} />
  )
}
