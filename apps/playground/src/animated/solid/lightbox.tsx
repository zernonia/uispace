import { Lightbox } from '@registry/solid/lightbox'
import { useLog } from '../../components/solid/log'
import { photos } from '../items'

export function Example() {
  const log = useLog()
  return <Lightbox items={photos} onOpenChange={(e) => log(`${e.open ? 'Opened' : 'Closed'} ${e.item.title}`)} />
}
