<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import FlipCounter from '@registry/svelte/flip-counter.svelte'

  let raised = $state(48213)
</script>

<div class="demo-scene scene-flips">
  <span class="scene-who"><b>Halden II</b><small>Kilometres since she was built</small></span>
  <div data-slot="stack">
    <FlipCounter value={raised} label={'Kilometres'} trailing={'km'} digits={6} separator={''} />
    <div data-slot="controls"><button type="button" onclick={() => (raised = raised + 9)}>A crossing</button><button type="button" onclick={() => (raised = raised + 1840)}>A season</button><button type="button" onclick={() => (raised = raised - 9)}>Back a trip</button></div>
  </div>
</div>
