<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import Masonry from '@registry/svelte/masonry.svelte'
  import { useLog } from '../../components/svelte/log'
  import { tripWall, shuffled, wallOf, wallStart, wallMore } from '../items'

  const log = useLog()
  let seen = $state(wallStart)
</script>

<div class="demo-scene scene-scroll scene-wall" role="region" aria-label="Scroll here" tabindex="0">
  <Masonry items={seen} columnWidth={140} gap={10} label={'Photographs'} onendreached={(e) => { seen = wallMore(seen); log(`${e.count} photos, and more coming`) }} />
</div>
