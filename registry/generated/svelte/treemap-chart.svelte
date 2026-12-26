<script lang="ts">
  // Generated from registry/treemap-chart/treemap-chart.spec.mjs: edit the spec, then run `pnpm generate`.
  // Rectangles sized by value in a squarified layout: a tile with children opens into them as the tiles fly to their new places, a breadcrumb leads back up, and the tile under the pointer shows its share.
  import { onMount, untrack } from 'svelte'
  import { createTreemapChart, type TreemapNode } from '@uispace/core/treemap-chart'

  let { data, label, format, class: className }: {
    data: TreemapNode[]
    label?: string
    format?: Intl.NumberFormatOptions
    class?: string
  } = $props()

  const controller = createTreemapChart({
    data: untrack(() => data),
    label: untrack(() => label),
    format: untrack(() => format),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setData(data))
  $effect(() => controller.setLabel(label))
  $effect(() => controller.setFormat(format))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'treemap-chart', controller: controller, agent: {'actions':{'open':'Open a tile that has children by its index.','up':'Go back up to a depth; 0 is the root.','highlight':'Light one tile by its index; -1 clears it.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<figure data-slot="treemap-chart" data-us="" bind:this={root} data-shown={view.shown ? '' : undefined} class={className}>
  <nav data-slot="treemap-chart-crumbs" aria-label="Level">
    {#each view.crumbs as c (c.id)}
      <button type="button" data-slot="treemap-chart-crumb" aria-current={c.last ? 'true' : undefined} disabled={c.last} onclick={() => controller.up(c.depth)}>{c.label}</button>
    {/each}
    <span data-slot="treemap-chart-total">{view.total}</span>
  </nav>
  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
  <div data-slot="treemap-chart-plot" tabindex="0" role="group" aria-label={view.summary} data-depth={view.depth}>
    <div data-slot="treemap-chart-tiles">
      {#each view.tiles as t (t.id)}
        <button type="button" tabindex="-1" data-slot="treemap-chart-tile" data-size={t.size} data-open={t.open ? '' : undefined} data-active={t.active ? '' : undefined} data-dim={t.dim ? '' : undefined} onclick={() => controller.open(t.index)} style:--x={t.x} style:--y={t.y} style:--w={t.w} style:--h={t.h} style:--c={t.color} style:--i={t.index}>
          <b aria-hidden="true">{t.label}</b>
          <span data-slot="treemap-chart-value" aria-hidden="true">{t.value}</span>
          {#if t.count}
            <span data-slot="treemap-chart-count" aria-hidden="true">{t.count}</span>
          {/if}
          <span data-slot="sr-only">{t.aria}</span>
        </button>
      {/each}
    </div>
    {#if view.tip}
      <div data-slot="treemap-chart-tip" aria-hidden="true" style:--x={view.tip?.x ?? '0%'} style:--y={view.tip?.y ?? '0%'}>
        <small>{view.tip?.label ?? ''}</small>
        <b>{view.tip?.value ?? ''}</b>
        <span>{(view.tip?.share ?? '') + ' of this level'}</span>
      </div>
    {/if}
  </div>
</figure>
