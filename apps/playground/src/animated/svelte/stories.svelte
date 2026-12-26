<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import Stories from '@registry/svelte/stories.svelte'
  import { useLog } from '../../components/svelte/log'
  import { tripStories, storyAuthor, storyFace } from '../items'

  const log = useLog()

</script>

<Stories items={tripStories} author={storyAuthor} avatar={storyFace} time={'2 h'} onchange={(e) => log(`Story ${e.index + 1}: ${e.item.title}`)} onclose={(e) => log(`Closed${e.swiped ? " with a swipe" : ""}`)} onend={(e) => log(`That was the last one`)} />
