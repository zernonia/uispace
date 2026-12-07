/** @jsxImportSource react */
import { Lightbox } from '@registry/react/lightbox'
import { useLog } from '../../components/react/log'
import { photos } from '../items'

export function Example() {
  const log = useLog()
  return <Lightbox items={photos} onOpenChange={(e) => log(`${e.open ? 'Opened' : 'Closed'} ${e.item.title}`)} />
}
