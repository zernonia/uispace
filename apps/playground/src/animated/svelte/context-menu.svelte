<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ContextMenu from '@registry/svelte/context-menu.svelte'
  import { useLog } from '../../components/svelte/log'
  import { menuItems } from '../items'

  const log = useLog()

</script>

<ContextMenu items={menuItems} onselect={(e) => log(`Chose ${e.item.label}`)}><div class="context-demo"><span class="context-demo-file">PDF</span><b>Q3 roadmap.pdf</b><small>2.4 MB · right-click for actions</small></div></ContextMenu>
