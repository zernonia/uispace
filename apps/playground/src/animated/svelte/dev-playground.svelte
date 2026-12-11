<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import DevPlayground from '@registry/svelte/dev-playground.svelte'
  import { useLog } from '../../components/svelte/log'
  import { codeSample, terminalLines } from '../items'

  const log = useLog()

</script>

<DevPlayground heading={'Try it'} subheading={'Edit nothing, press Run, watch it build.'} code={codeSample} filename={'Trips.tsx'} output={terminalLines} onrun={(e) => log(`Run ${e.runs}`)} />
