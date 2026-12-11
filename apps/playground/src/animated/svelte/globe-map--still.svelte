<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import GlobeMap from '@registry/svelte/globe-map.svelte'
  import { useLog } from '../../components/svelte/log'
  import { worldAtlas, offices, officeLinks, wholeNumber } from '../items'

  const log = useLog()

</script>

<div class="demo-scene scene-map scene-globe-map">
  <GlobeMap geo={worldAtlas} markers={offices} arcs={officeLinks} format={wholeNumber} still={true} onselect={(e) => log(`Facing ${e.id}`)} />
</div>
