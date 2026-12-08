<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ThemeToggle from '@registry/svelte/theme-toggle.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()

</script>

<div class="demo-scene scene-bar">
  <b class="scene-brand"><i></i>Northwind</b><nav class="scene-nav"><span>Docs</span><span>Blog</span><span>Pricing</span></nav>
  <ThemeToggle dark={true} onchange={(e) => log(`${e.dark ? 'Dark' : 'Light'} theme`)} />
</div>
