<script lang="ts">
  // Generated from registry/sheet/sheet.spec.mjs: edit the spec, then run `pnpm generate`.
  // A bottom sheet with snap points: drag or flick it between them, it rubber-bands past the ends, and its content scrolls only once it is fully open. Its handle is a button for the keyboard, Escape closes it and focus moves in and back.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createSheet } from '@uispace/core/sheet'

  let { snaps, snap, onsnapchange, children, class: className }: {
    snaps?: number[]
    snap?: number
    onsnapchange?: (event: { snap: number }) => void
    children?: Snippet
    class?: string
  } = $props()

  const controller = createSheet({
    snaps: untrack(() => snaps),
    snap: untrack(() => snap),
    onSnapChange: (event) => onsnapchange?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setSnaps(snaps))
  $effect(() => controller.setSnap(snap))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'sheet', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="sheet" data-us="" bind:this={root} data-snap={view.snap} class={className}>
  <div data-slot="sheet-backdrop"></div>
  <div data-slot="sheet-panel" role="dialog" aria-modal="false" aria-label="Sheet">
    <button type="button" data-slot="sheet-handle" aria-label="Resize sheet" aria-keyshortcuts="ArrowUp ArrowDown Home End"></button>
    <div data-slot="sheet-content" data-sheet-scroll="">{@render children?.()}</div>
  </div>
</div>
