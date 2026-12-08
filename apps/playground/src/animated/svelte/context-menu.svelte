<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ContextMenu from '@registry/svelte/context-menu.svelte'
  import { useLog } from '../../components/svelte/log'
  import { menuItems } from '../items'

  const log = useLog()

</script>

<ContextMenu items={menuItems} onselect={(e) => log(`Chose ${e.item.label}`)}><div class="context-demo">Right-click here</div></ContextMenu>
