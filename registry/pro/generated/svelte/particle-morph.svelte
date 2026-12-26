<script lang="ts">
  // Generated from registry/pro/particle-morph/particle-morph.spec.mjs: edit the spec, then run `pnpm generate`.
  // Thousands of particles flowing between a sphere, torus, helix and cube; click for the next shape.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createParticleMorph } from '@uispace/pro/particle-morph'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createParticleMorph({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'particle-morph', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="particle-morph" data-us="" bind:this={root} class={className}>
  <canvas data-slot="particle-morph-canvas" aria-hidden="true"></canvas>
  <div data-slot="particle-morph-content">{@render children?.()}</div>
</div>
