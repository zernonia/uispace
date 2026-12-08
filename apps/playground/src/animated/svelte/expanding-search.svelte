<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ExpandingSearch from '@registry/svelte/expanding-search.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()

</script>

<div class="demo-scene scene-bar">
  <b class="scene-brand"><i></i>Northwind</b><nav class="scene-nav"><span>Docs</span><span>Blog</span><span>Pricing</span></nav>
  <ExpandingSearch onquery={(e) => log(`Searching for “${e.query}”`)} />
</div>
