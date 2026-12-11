<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import CodeBlock from '@registry/svelte/code-block.svelte'
  import { useLog } from '../../components/svelte/log'
  import { codeSample, cssSample } from '../items'

  const log = useLog()

</script>

<CodeBlock code={cssSample} filename={'theme.css'} highlight={'6-8'} oncopied={(e) => log('Copied the code')} />
