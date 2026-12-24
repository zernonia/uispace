<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ExpandingSearch from '@registry/svelte/expanding-search.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()

</script>

<div class="demo-scene scene-bar scene-bar-site">
  <b class="scene-brand"><i></i>Northwind</b><nav class="scene-nav"><span>Docs</span><span>Blog</span><span>Pricing</span></nav>
  <ExpandingSearch onquery={(e) => log(`Searching for “${e.query}”`)} />
  <div class="scene-site"><b>Slow trips, well planned</b><span>Trains, small hotels and one good meal a day.</span></div>
</div>
