<script lang="ts">
  // Generated from registry/pro/particle-text/particle-text.spec.mjs: edit the spec, then run `pnpm generate`.
  // A word drawn in WebGL particles that spring into place, scatter from the pointer, and fly into the next word when the text changes.
  import { onMount, untrack } from 'svelte'
  import { createParticleText } from '@uispace/pro/particle-text'

  let { text, color, class: className }: {
    text: string
    color?: string
    class?: string
  } = $props()

  const controller = createParticleText({
    text: untrack(() => text),
    color: untrack(() => color),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setText(text))
  $effect(() => controller.setColor(color))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'particle-text', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="particle-text" role="img" data-us="" bind:this={root} aria-label={view.text} class={className}>
  <canvas data-slot="particle-text-canvas" aria-hidden="true"></canvas>
</div>
