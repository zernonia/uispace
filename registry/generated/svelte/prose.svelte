<script lang="ts">
  // Generated from registry/prose/prose.spec.mjs: edit the spec, then run `pnpm generate`.
  // Readable typography for rich text you don't control: headings, lists, quotes, code and tables.
  import { onMount, type Snippet } from 'svelte'
  import { createProse } from '@uispace/core/prose'

  let { children, class: className }: {
    children?: Snippet
    class?: string
  } = $props()

  const controller = createProse({
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'prose', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="prose" data-us="" bind:this={root} class={className}>{@render children?.()}</div>
