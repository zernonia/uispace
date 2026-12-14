<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import { ContextMenuTarget, ContextMenuContent, ContextMenuItem, ContextMenuShortcut, ContextMenuSeparator, ContextMenuRoot } from '@registry/svelte/context-menu-parts'
  import { useLog } from '../../components/svelte/log'
  import { menuItems } from '../items'

  const log = useLog()
</script>

<ContextMenuRoot onselect={(e) => log(`Chose ${e.item.id}`)}>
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
    <ContextMenuItem value="share" disabled={true}>Share (offline)</ContextMenuItem>
    <ContextMenuSeparator />
    <ContextMenuItem value="delete" danger={true}>
      Delete
      <ContextMenuShortcut>⌫</ContextMenuShortcut>
    </ContextMenuItem>
  </ContextMenuContent>
</ContextMenuRoot>
