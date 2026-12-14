<script lang="ts">
  // Generated from registry/pro/orb/orb.spec.mjs: edit the spec, then run `pnpm generate`.
  // A glossy, slowly churning sphere that turns to face the pointer.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createOrb } from '@uispace/pro/orb'

  let { color, children }: {
    color?: string
    children?: Snippet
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

<div data-slot="orb" bind:this={root}>
  <canvas data-slot="orb-canvas" aria-hidden="true"></canvas>
  <div data-slot="orb-content">{@render children?.()}</div>
</div>
