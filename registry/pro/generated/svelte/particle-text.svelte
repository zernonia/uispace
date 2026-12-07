<script lang="ts">
  // Generated from registry/pro/particle-text/particle-text.spec.mjs: edit the spec, then run `pnpm generate`.
  // A word drawn in WebGL particles that spring into place, scatter from the pointer, and fly into the next word when the text changes.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createParticleText } from '@uiverse/pro/particle-text'

  let { text, color }: {
    text: string
    color?: string
  } = $props()

  const controller = createParticleText({
    text: untrack(() => text),
    color: untrack(() => color),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setText(text))
  $effect(() => controller.setColor(color))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="particle-text" role="img" bind:this={root} aria-label={state.text}>
  <canvas data-slot="particle-text-canvas" aria-hidden="true"></canvas>
</div>
