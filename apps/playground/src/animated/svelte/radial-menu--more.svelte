<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import RadialMenu from '@registry/svelte/radial-menu.svelte'
  import { useLog } from '../../components/svelte/log'
  import { actions, actionsMore } from '../items'

  const log = useLog()

</script>

<div class="demo-scene scene-canvas scene-photo scene-photo-dusk">
  <p class="scene-hint">Press + for quick actions</p>
  <RadialMenu items={actionsMore} onselect={(e) => log(`${e.item.label}`)} />
</div>
