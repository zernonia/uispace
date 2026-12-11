<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import DeployPipeline from '@registry/svelte/deploy-pipeline.svelte'
  import { useLog } from '../../components/svelte/log'
  import { stages, stagesGreen } from '../items'

  const log = useLog()

</script>

<DeployPipeline stages={stagesGreen} onfinish={(e) => log(e.ok ? 'Deployed' : `Failed at ${e.stage}`)} />
