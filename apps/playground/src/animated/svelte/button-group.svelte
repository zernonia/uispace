<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ButtonGroup from '@registry/svelte/button-group.svelte'

  let orientation = $state('horizontal')
</script>

<div data-slot="stack">
  <ButtonGroup orientation={orientation}><div class="group-demo"><button data-slot="button" data-variant="outline" type="button">Archive</button><button data-slot="button" data-variant="outline" type="button">Report</button><button data-slot="button" data-variant="outline" type="button">Snooze</button></div></ButtonGroup>
  <div data-slot="controls"><button type="button" onclick={() => (orientation = orientation === 'horizontal' ? 'vertical' : 'horizontal')}>Flip</button></div>
</div>
