<script lang="ts">
  // Generated from registry/pro/orb/orb.spec.mjs: edit the spec, then run `pnpm generate`.
  // A glossy, slowly churning sphere that turns to face the pointer.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createOrb } from '@uispace/pro/orb'

  let { color, children, class: className }: {
    color?: string
    children?: Snippet
    class?: string
  } = $props()

  const controller = createOrb({
    color: untrack(() => color),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColor(color))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'orb', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="orb" data-us="" bind:this={root} class={className}>
  <canvas data-slot="orb-canvas" aria-hidden="true"></canvas>
  <div data-slot="orb-content">{@render children?.()}</div>
</div>
