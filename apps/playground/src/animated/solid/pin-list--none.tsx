// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { PinList } from '@registry/solid/pin-list'
import { useLog } from '../../components/solid/log'
import { pinItems, pinItemsUnpinned } from '../items'

export function Example() {
  const log = useLog()
  return (
    <PinList items={pinItemsUnpinned} onPinChange={(e) => log(`${e.pinned ? 'Pinned' : 'Unpinned'} ${e.item.title}`)} />
  )
}
