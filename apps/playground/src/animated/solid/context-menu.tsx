// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ContextMenu } from '@registry/solid/context-menu'
import { useLog } from '../../components/solid/log'
import { menuItems } from '../items'

export function Example() {
  const log = useLog()
  return (
    <ContextMenu items={menuItems} onSelect={(e) => log(`Chose ${e.item.label}`)}><div class="context-demo">Right-click here</div></ContextMenu>
  )
}
