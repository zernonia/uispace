<script lang="ts">
  // Generated from registry/tour/tour.spec.mjs: edit the spec, then run `pnpm generate`.
  // Which step this is: 2 of 4.
  import { getTourContext } from './tour-context'

  const context = getTourContext('Count')
  let view = $derived(context.state)
</script>

<div data-slot="tour-count">{view.number} of {view.count}</div>
