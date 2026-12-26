<script lang="ts">
  // Generated from registry/tilt-card/tilt-card.spec.mjs: edit the spec, then run `pnpm generate`.
  // A card that turns toward the pointer in 3D, with glare where the light catches it.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createTiltCard } from '@uispace/core/tilt-card'

  let { max, children, class: className }: {
    max?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createTiltCard({
    max: untrack(() => max),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setMax(max))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'tilt-card', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="tilt-card" data-us="" bind:this={root} class={className}>
  <div data-slot="tilt-card-inner">
    {@render children?.()}
    <span data-slot="tilt-card-glare" aria-hidden="true"></span>
  </div>
</div>
