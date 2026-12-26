<script lang="ts">
  // Generated from registry/empty/empty.spec.mjs: edit the spec, then run `pnpm generate`.
  // The state shown when there is nothing yet: an icon, a title, a line and actions.
  import { onMount, type Snippet } from 'svelte'
  import { createEmpty } from '@uispace/core/empty'

  let { icon, title, children, actions, class: className }: {
    icon?: Snippet
    title?: Snippet
    children?: Snippet
    actions?: Snippet
    class?: string
  } = $props()

  const controller = createEmpty({
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'empty', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="empty" data-us="" bind:this={root} class={className}>
  <div data-slot="empty-media" aria-hidden="true">{@render icon?.()}</div>
  <div data-slot="empty-title">{@render title?.()}</div>
  <div data-slot="empty-description">{@render children?.()}</div>
  <div data-slot="empty-actions">{@render actions?.()}</div>
</div>
