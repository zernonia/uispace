<script lang="ts">
  // Generated from registry/pro/sound-sphere/sound-sphere.spec.mjs: edit the spec, then run `pnpm generate`.
  // A sphere pulsing to an unheard beat, its surface rippling in rings; it leans toward the pointer and kicks on a click.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createSoundSphere } from '@uispace/pro/sound-sphere'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createSoundSphere({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'sound-sphere', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="sound-sphere" data-us="" bind:this={root} class={className}>
  <canvas data-slot="sound-sphere-canvas" aria-hidden="true"></canvas>
  <div data-slot="sound-sphere-content">{@render children?.()}</div>
</div>
