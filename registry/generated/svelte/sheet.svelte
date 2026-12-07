<script lang="ts">
  // Generated from registry/sheet/sheet.spec.mjs: edit the spec, then run `pnpm generate`.
  // A bottom sheet with snap points: drag or flick it between them, it rubber-bands past the ends, and its content scrolls only once it is fully open.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createSheet } from '@uiverse/core/sheet'

  let { snaps, snap, onsnapchange, children }: {
    snaps?: number[]
    snap?: number
    onsnapchange?: (event: { snap: number }) => void
    children?: Snippet
  } = $props()

  const controller = createSheet({
    snaps: untrack(() => snaps),
    snap: untrack(() => snap),
    onSnapChange: (event) => onsnapchange?.(event),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setSnaps(snaps))
  $effect(() => controller.setSnap(snap))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="sheet" bind:this={root} data-snap={state.snap}>
  <div data-slot="sheet-backdrop"></div>
  <div data-slot="sheet-panel" role="dialog" aria-modal="false">
    <div data-slot="sheet-handle" aria-hidden="true"></div>
    <div data-slot="sheet-content" data-sheet-scroll>{@render children?.()}</div>
  </div>
</div>
