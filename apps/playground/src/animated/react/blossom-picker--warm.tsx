/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { BlossomPicker } from '@registry/react/blossom-picker'
import { useLog } from '../../components/react/log'

export function Example() {
  const log = useLog()
  return (
    <BlossomPicker hues={[0, 12, 24, 36, 48, 60, 72, 84, 340, 320, 300, 350]} pastels={[20, 50, 80, 10]} onChange={(e) => log(`${e.hex} (petal ${e.index}, shade ${e.shade})`)} />
  )
}
