<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ShortcutList from '@registry/svelte/shortcut-list.svelte'
  import { shortcuts } from '../items'


</script>

<ShortcutList groups={shortcuts.slice(1, 2)} placeholder={'Find an editing shortcut…'} />
