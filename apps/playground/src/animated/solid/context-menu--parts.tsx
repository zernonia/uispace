// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ContextMenuTarget, ContextMenuContent, ContextMenuItem, ContextMenuShortcut, ContextMenuSeparator, ContextMenuRoot } from '@registry/solid/context-menu-parts'
import { useLog } from '../../components/solid/log'
import { menuItems } from '../items'

export function Example() {
  const log = useLog()
  return (
    <ContextMenuRoot onSelect={(e) => log(`Chose ${e.item.id}`)}>
      <ContextMenuTarget><div class="context-demo"><span class="context-demo-file">FIG</span><b>Homepage hero.fig</b><small>8.1 MB · right-click for actions</small></div></ContextMenuTarget>
      <ContextMenuContent>
        <ContextMenuItem value="open">
          Open
          <ContextMenuShortcut>⏎</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem value="duplicate">
          Duplicate
          <ContextMenuShortcut>⌘D</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem value="share" disabled>Share (offline)</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem value="delete" danger>
          Delete
          <ContextMenuShortcut>⌫</ContextMenuShortcut>
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenuRoot>
  )
}
