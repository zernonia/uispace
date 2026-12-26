<script lang="ts">
  // Generated from registry/button-group/button-group.spec.mjs: edit the spec, then run `pnpm generate`.
  // Buttons joined into one control, horizontal or vertical.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createButtonGroup } from '@uispace/core/button-group'

  let { orientation, children, class: className }: {
    orientation?: 'horizontal' | 'vertical'
    children?: Snippet
    class?: string
  } = $props()

  const controller = createButtonGroup({
    orientation: untrack(() => orientation),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setOrientation(orientation))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'button-group', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div role="group" data-slot="button-group" data-us="" bind:this={root} data-orientation={view.orientation ?? 'horizontal'} class={className}>{@render children?.()}</div>
