<script lang="ts">
  // Generated from registry/grid-layout/grid-layout.spec.mjs: edit the spec, then run `pnpm generate`.
  // Draggable, resizable tiles on a column grid after react-grid-layout: a placeholder shows where a tile lands, others move aside and float up, and the tile springs into place.
  import { onMount, untrack } from 'svelte'
  import { createGridLayout, type GridItem } from '@uispace/core/grid-layout'

  let { items, cols, rowHeight, gap, onlayoutchange, class: className }: {
    items: GridItem[]
    cols?: number
    rowHeight?: number
    gap?: number
    onlayoutchange?: (event: { items: GridItem[] }) => void
    class?: string
  } = $props()

  const controller = createGridLayout({
    items: untrack(() => items),
    cols: untrack(() => cols),
    rowHeight: untrack(() => rowHeight),
    gap: untrack(() => gap),
    onLayoutChange: (event) => onlayoutchange?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setItems(items))
  $effect(() => controller.setCols(cols))
  $effect(() => controller.setRowHeight(rowHeight))
  $effect(() => controller.setGap(gap))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'grid-layout', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="grid-layout" data-us="" bind:this={root} data-dragging={view.dragging || undefined} class={className}>
  <div data-slot="grid-layout-board" style:--cols={view.cols} style:--col={view.col} style:--row={view.row} style:--gap={view.gap} style:--height={view.height}>
    {#if view.placeholder}
      <div data-slot="grid-layout-placeholder" aria-hidden="true" style:--x={view.placeholder?.x ?? '0'} style:--y={view.placeholder?.y ?? '0'} style:--w={view.placeholder?.w ?? '1'} style:--h={view.placeholder?.h ?? '1'}></div>
    {/if}
    {#each view.tiles as t (t.id)}
      <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
      <article data-slot="grid-layout-item" tabindex="0" aria-roledescription="movable tile" data-id={t.id} aria-label={t.aria} data-moving={t.moving ? '' : undefined} data-mode={t.mode || undefined} data-settling={t.settling ? '' : undefined} data-static={t.locked ? '' : undefined} style:--x={t.x} style:--y={t.y} style:--w={t.w} style:--h={t.h} style:--dx={t.dx} style:--dy={t.dy} style:--pw={t.pw} style:--ph={t.ph} style:--c={t.color} style:--i={t.index}>
        <header data-slot="grid-layout-handle">
          <span data-slot="grid-layout-grip" aria-hidden="true"></span>
          <b>{t.title}</b>
        </header>
        {#if t.value}
          <strong data-slot="grid-layout-value">{t.value}</strong>
        {/if}
        {#if t.description}
          <p data-slot="grid-layout-description">{t.description}</p>
        {/if}
        {#if !t.locked}
          <span data-slot="grid-layout-resize" aria-hidden="true"></span>
        {/if}
      </article>
    {/each}
  </div>
</div>
