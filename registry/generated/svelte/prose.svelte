<script lang="ts">
  // Generated from registry/prose/prose.spec.mjs: edit the spec, then run `pnpm generate`.
  // Readable typography for rich text you don't control: headings, lists, quotes, code and tables.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createProse } from '@uiverse/core/prose'

  let { children }: {
    children?: Snippet
  } = $props()

  const controller = createProse({
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="prose" bind:this={root}>{@render children?.()}</div>
