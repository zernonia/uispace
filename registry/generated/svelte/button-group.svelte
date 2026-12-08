<script lang="ts">
  // Generated from registry/button-group/button-group.spec.mjs: edit the spec, then run `pnpm generate`.
  // Buttons joined into one control, horizontal or vertical.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createButtonGroup } from '@uiverse/core/button-group'

  let { orientation, children }: {
    orientation?: 'horizontal' | 'vertical'
    children?: Snippet
  } = $props()

  const controller = createButtonGroup({
    orientation: untrack(() => orientation),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setOrientation(orientation))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div role="group" data-slot="button-group" bind:this={root} data-orientation={state.orientation ?? 'horizontal'}>{@render children?.()}</div>
