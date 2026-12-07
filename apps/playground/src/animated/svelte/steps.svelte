<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import Steps from '@registry/svelte/steps.svelte'
  import { stepsList } from '../items'

  let current = $state(1)
</script>

<div data-slot="stack">
  <Steps items={stepsList} current={current} />
  <div data-slot="controls"><button type="button" onclick={() => (current = Math.max(0, current - 1))}>Back</button><button type="button" onclick={() => (current = Math.min(3, current + 1))}>Next</button></div>
</div>
