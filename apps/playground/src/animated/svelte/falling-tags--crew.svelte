<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import FallingTags from '@registry/svelte/falling-tags.svelte'
  import { useLog } from '../../components/svelte/log'
  import { weekendTags, moreTags, crewTags } from '../items'

  const log = useLog()

</script>

<FallingTags items={crewTags} label={'The crew'} gravity={0.18} bounce={0.62} onselect={(e) => log(`${e.item.label}, noted`)} />
