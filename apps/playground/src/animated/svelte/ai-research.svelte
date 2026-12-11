<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import AiResearch from '@registry/svelte/ai-research.svelte'
  import { useLog } from '../../components/svelte/log'
  import { thought, researchAnswer, sourceLinks, promptModels } from '../items'

  const log = useLog()

</script>

<AiResearch heading={'Research'} subheading={'Ask anything about building components.'} thought={thought} answer={researchAnswer} sources={sourceLinks} models={promptModels} onask={(e) => log(`Asked: ${e.text}`)} />
