<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ThemeToggle from '@registry/svelte/theme-toggle.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()

</script>

<ThemeToggle dark={true} onchange={(e) => log(`${e.dark ? 'Dark' : 'Light'} theme`)} />
