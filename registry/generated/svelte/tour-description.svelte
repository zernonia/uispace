<script lang="ts">
  // Generated from registry/tour/tour.spec.mjs: edit the spec, then run `pnpm generate`.
  // The step’s text.
  import { getTourContext } from './tour-context'

  const context = getTourContext('Description')
  let view = $derived(context.state)
</script>

<p data-slot="tour-body">{view.step?.body ?? ''}</p>
