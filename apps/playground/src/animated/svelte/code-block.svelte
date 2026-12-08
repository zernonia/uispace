<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import CodeBlock from '@registry/svelte/code-block.svelte'
  import { useLog } from '../../components/svelte/log'
  import { codeSample } from '../items'

  const log = useLog()

</script>

<CodeBlock code={codeSample} filename={'Trips.tsx'} highlight={'6-9'} oncopied={(e) => log('Copied the code')} />
