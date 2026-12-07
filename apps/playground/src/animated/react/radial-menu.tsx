/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { RadialMenu } from '@registry/react/radial-menu'
import { useLog } from '../../components/react/log'
import { actions } from '../items'

export function Example() {
  const log = useLog()
  return (
    <RadialMenu items={actions} onSelect={(e) => log(`${e.item.label}`)} />
  )
}
