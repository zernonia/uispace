<script lang="ts">
  // Generated from registry/tilt-card/tilt-card.spec.mjs: edit the spec, then run `pnpm generate`.
  // A card that turns toward the pointer in 3D, with glare where the light catches it.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createTiltCard } from '@uiverse/core/tilt-card'

  let { max, children }: {
    max?: number
    children?: Snippet
  } = $props()

  const controller = createTiltCard({
    max: untrack(() => max),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setMax(max))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="tilt-card" bind:this={root}>
  <div data-slot="tilt-card-inner">
    {@render children?.()}
    <span data-slot="tilt-card-glare" aria-hidden="true"></span>
  </div>
</div>
