/** @jsxImportSource react */
import { Dock } from '@registry/react/dock'
import { useLog } from '../../components/react/log'
import { apps } from '../items'

export function Example() {
  const log = useLog()
  return <Dock items={apps} onSelect={(e) => log(`Opened ${e.item.label}`)} />
}
