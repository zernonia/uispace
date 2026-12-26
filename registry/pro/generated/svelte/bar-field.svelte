<script lang="ts">
  // Generated from registry/pro/bar-field/bar-field.spec.mjs: edit the spec, then run `pnpm generate`.
  // A city of glowing bars rising and falling in waves; bars swell under the pointer, holding makes them jump.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createBarField } from '@uispace/pro/bar-field'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createBarField({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'bar-field', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="bar-field" data-us="" bind:this={root} class={className}>
  <canvas data-slot="bar-field-canvas" aria-hidden="true"></canvas>
  <div data-slot="bar-field-content">{@render children?.()}</div>
</div>
