<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import RoadmapVote from '@registry/svelte/roadmap-vote.svelte'
  import { useLog } from '../../components/svelte/log'
  import { roadmapItems, stepsList } from '../items'

  const log = useLog()

</script>

<RoadmapVote heading={'What should we build next?'} subheading={'Put it in your order.'} items={roadmapItems} stages={stepsList} stage={1} onreorder={(e) => log(`Order: ${e.ids.join(", ")}`)} />
