// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { FallingTags } from '@registry/solid/falling-tags'
import { useLog } from '../../components/solid/log'
import { weekendTags, moreTags, crewTags } from '../items'

export function Example() {
  const log = useLog()
  return (
    <FallingTags items={crewTags} label={'The crew'} gravity={0.18} bounce={0.62} onSelect={(e) => log(`${e.item.label}, noted`)} />
  )
}
