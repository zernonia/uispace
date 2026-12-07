import { Dock } from '@registry/solid/dock'
import { useLog } from '../../components/solid/log'
import { apps } from '../items'

export function Example() {
  const log = useLog()
  return <Dock items={apps} onSelect={(e) => log(`Opened ${e.item.label}`)} />
}
