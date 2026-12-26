<script lang="ts">
  // Generated from registry/pro/neon-sign/neon-sign.spec.mjs: edit the spec, then run `pnpm generate`.
  // Your words in glowing glass tubes on a brick wall, humming and flickering with light washing the bricks; a click switches it off and it stutters back on.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createNeonSign } from '@uispace/pro/neon-sign'

  let { colors, speed, text, children, class: className }: {
    colors?: string[]
    speed?: number
    text?: string
    children?: Snippet
    class?: string
  } = $props()

  const controller = createNeonSign({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
    text: untrack(() => text),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  $effect(() => controller.setText(text))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'neon-sign', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="neon-sign" data-us="" bind:this={root} class={className}>
  <canvas data-slot="neon-sign-canvas" aria-hidden="true"></canvas>
  <div data-slot="neon-sign-content">{@render children?.()}</div>
</div>
