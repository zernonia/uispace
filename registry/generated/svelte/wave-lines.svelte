<script lang="ts">
  // Generated from registry/wave-lines/wave-lines.spec.mjs: edit the spec, then run `pnpm generate`.
  // Rows of fine lines that undulate and bunch up around the pointer.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createWaveLines } from '@uispace/scenes/wave-lines'

  let { color, children, class: className }: {
    color?: string
    children?: Snippet
    class?: string
  } = $props()

  const controller = createWaveLines({
    color: untrack(() => color),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColor(color))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'wave-lines', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="wave-lines" data-us="" bind:this={root} class={className}>
  <canvas data-slot="wave-lines-canvas" aria-hidden="true"></canvas>
  <div data-slot="wave-lines-content">{@render children?.()}</div>
</div>
