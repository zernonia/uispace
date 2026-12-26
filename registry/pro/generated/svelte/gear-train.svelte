<script lang="ts">
  // Generated from registry/pro/gear-train/gear-train.spec.mjs: edit the spec, then run `pnpm generate`.
  // Brass and steel gears meshing on a dark plate, each turning at the speed its teeth demand; the pointer drives them and a click reverses the train.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createGearTrain } from '@uispace/pro/gear-train'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createGearTrain({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'gear-train', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="gear-train" data-us="" bind:this={root} class={className}>
  <canvas data-slot="gear-train-canvas" aria-hidden="true"></canvas>
  <div data-slot="gear-train-content">{@render children?.()}</div>
</div>
