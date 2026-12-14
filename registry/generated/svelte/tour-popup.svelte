<script lang="ts">
  // Generated from registry/tour/tour.spec.mjs: edit the spec, then run `pnpm generate`.
  // The spotlight and the card that glide from step to step, while the tour runs. Its children are the card.
  import type { Snippet } from 'svelte'
  import { getTourContext } from './tour-context'

  let { children }: {
    children?: Snippet
  } = $props()

  const context = getTourContext('Popup')
  let view = $derived(context.state)
</script>

{#if view.open}
  <div data-slot="tour-layer">
    <div data-slot="tour-spotlight" aria-hidden="true"></div>
    <div role="dialog" aria-modal="false" tabindex="-1" data-slot="tour-card" aria-label={view.step?.title ?? 'Tour'}>{@render children?.()}</div>
  </div>
{/if}
