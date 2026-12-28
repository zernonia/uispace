<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import FallingTags from '@registry/svelte/falling-tags.svelte'
  import { useLog } from '../../components/svelte/log'
  import { weekendTags, moreTags } from '../items'

  const log = useLog()
  let tags = $state(weekendTags)
</script>

<div data-slot="stack">
  <FallingTags items={tags} label={'A good weekend'} onselect={(e) => log(`${e.item.label}, noted`)} />
  <div data-slot="controls"><button type="button" onclick={() => (tags = moreTags(tags))}>Add a few</button><button type="button" onclick={() => (tags = moreTags([]))}>Start again</button></div>
</div>
