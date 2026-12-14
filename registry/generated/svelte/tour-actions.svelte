<script lang="ts">
  // Generated from registry/tour/tour.spec.mjs: edit the spec, then run `pnpm generate`.
  // The row for Skip, Back and Next at the foot of the card.
  import type { Snippet } from 'svelte'
  import { getTourContext } from './tour-context'

  let { children }: {
    children?: Snippet
  } = $props()

  const context = getTourContext('Actions')
</script>

<div data-slot="tour-actions">{@render children?.()}</div>
