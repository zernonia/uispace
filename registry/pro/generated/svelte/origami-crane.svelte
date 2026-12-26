<script lang="ts">
  // Generated from registry/pro/origami-crane/origami-crane.spec.mjs: edit the spec, then run `pnpm generate`.
  // A folded paper crane gliding in slow circles against a paper sky; the pointer tilts its flight and holding makes it climb.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createOrigamiCrane } from '@uispace/pro/origami-crane'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createOrigamiCrane({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'origami-crane', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="origami-crane" data-us="" bind:this={root} class={className}>
  <canvas data-slot="origami-crane-canvas" aria-hidden="true"></canvas>
  <div data-slot="origami-crane-content">{@render children?.()}</div>
</div>
