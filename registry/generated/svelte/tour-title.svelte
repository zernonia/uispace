<script lang="ts">
  // Generated from registry/tour/tour.spec.mjs: edit the spec, then run `pnpm generate`.
  // The step’s title.
  import { getTourContext } from './tour-context'

  const context = getTourContext('Title')
  let view = $derived(context.state)
</script>

<div data-slot="tour-title">{view.step?.title ?? ''}</div>
