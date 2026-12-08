/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ToggleGroup } from '@registry/react/toggle-group'
import { useLog } from '../../components/react/log'
import { alignOptions } from '../items'

export function Example() {
  const log = useLog()
  return (
    <ToggleGroup items={alignOptions} multiple={true} onValueChange={(e) => log(`Aligned ${e.value.join(', ')}`)} />
  )
}
