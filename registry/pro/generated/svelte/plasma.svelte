<script lang="ts">
  // Generated from registry/pro/plasma/plasma.spec.mjs: edit the spec, then run `pnpm generate`.
  // Interfering sine fields in the theme colours; the pointer adds its own wave source.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createPlasma } from '@uispace/pro/plasma'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createPlasma({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'plasma', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="plasma" data-us="" bind:this={root} class={className}>
  <canvas data-slot="plasma-canvas" aria-hidden="true"></canvas>
  <div data-slot="plasma-content">{@render children?.()}</div>
</div>
