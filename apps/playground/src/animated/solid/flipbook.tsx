// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Flipbook } from '@registry/solid/flipbook'
import { useLog } from '../../components/solid/log'
import { northMagazine } from '../items'

export function Example() {
  const log = useLog()
  return (
    <Flipbook pages={northMagazine} page={3} label={'North, issue nine'} onPageChange={(e) => log(`Page ${e.page + 1}`)} />
  )
}
