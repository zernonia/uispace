<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import InlineCitation from '@registry/svelte/inline-citation.svelte'
  import { useLog } from '../../components/svelte/log'
  import { citedText, citedSources } from '../items'

  const log = useLog()

</script>

<div class="demo-scene scene-chatlog">
  <p class="scene-ask">Why do cats purr?</p>
  <InlineCitation text={citedText} sources={citedSources} onopen={(e) => log(`Opening source ${e.index + 1}`)} />
</div>
