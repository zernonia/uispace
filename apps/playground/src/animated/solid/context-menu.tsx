// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ContextMenu } from '@registry/solid/context-menu'
import { useLog } from '../../components/solid/log'
import { menuItems } from '../items'

export function Example() {
  const log = useLog()
  return (
    <ContextMenu items={menuItems} onSelect={(e) => log(`Chose ${e.item.label}`)}><div class="context-demo"><span class="context-demo-file">PDF</span><b>Q3 roadmap.pdf</b><small>2.4 MB · right-click for actions</small></div></ContextMenu>
  )
}
