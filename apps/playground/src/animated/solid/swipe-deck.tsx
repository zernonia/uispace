import { SwipeDeck } from '@registry/solid/swipe-deck'
import { useLog } from '../../components/solid/log'
import { trips, describe } from '../items'

export function Example() {
  const log = useLog()
  return (
    <SwipeDeck
      items={trips}
      onSwipe={(e) => log(describe(e))}
      onUndo={(e) => log(`Brought back ${e.item.title}`)}
      renderEmpty={() => 'All caught up. Undo brings one back.'}
    />
  )
}
