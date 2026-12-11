<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ShortcutsPanel from '@registry/svelte/shortcuts-panel.svelte'
  import { useLog } from '../../components/svelte/log'
  import { shortcuts } from '../items'

  const log = useLog()

</script>

<ShortcutsPanel heading={'Keyboard shortcuts'} subheading={'Everything without the mouse.'} groups={shortcuts} onplatformchange={(e) => log(`Platform: ${e.platform}`)} />
