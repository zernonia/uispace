<script lang="ts">
  // Generated from registry/pro/tornado/tornado.spec.mjs: edit the spec, then run `pnpm generate`.
  // Thousands of specks spiralling up a twisting funnel whose foot follows the pointer; holding spins it into a storm.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createTornado } from '@uispace/pro/tornado'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createTornado({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'tornado', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="tornado" data-us="" bind:this={root} class={className}>
  <canvas data-slot="tornado-canvas" aria-hidden="true"></canvas>
  <div data-slot="tornado-content">{@render children?.()}</div>
</div>
