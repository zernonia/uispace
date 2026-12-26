<script lang="ts">
  // Generated from registry/confetti/confetti.spec.mjs: edit the spec, then run `pnpm generate`.
  // Wrap a button: clicking it bursts confetti from the click, tumbling and falling around it.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createConfetti } from '@uispace/core/confetti'

  let { colors, children, class: className }: {
    colors?: string[]
    children?: Snippet
    class?: string
  } = $props()

  const controller = createConfetti({
    colors: untrack(() => colors),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'confetti', controller: controller, agent: {'actions':{'burst':'Fire a burst of confetti from the centre.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<span data-slot="confetti" data-us="" bind:this={root} class={className}>
  <canvas data-slot="confetti-canvas" hidden aria-hidden="true"></canvas>
  {@render children?.()}
</span>
