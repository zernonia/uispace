<script lang="ts">
  // Generated from registry/heatmap-chart/heatmap-chart.spec.mjs: edit the spec, then run `pnpm generate`.
  // Days as a grid of weeks shaded by value, like a contribution graph: columns ripple in, and the day under the pointer or the arrow keys shows its date and value.
  import { onMount, untrack } from 'svelte'
  import { createHeatmapChart, type HeatDatum } from '@uispace/core/heatmap-chart'

  let { data, unit, levels, format, class: className }: {
    data: HeatDatum[]
    unit?: string
    levels?: number
    format?: Intl.NumberFormatOptions
    class?: string
  } = $props()

  const controller = createHeatmapChart({
    data: untrack(() => data),
    unit: untrack(() => unit),
    levels: untrack(() => levels),
    format: untrack(() => format),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setData(data))
  $effect(() => controller.setUnit(unit))
  $effect(() => controller.setLevels(levels))
  $effect(() => controller.setFormat(format))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'heatmap-chart', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<figure data-slot="heatmap-chart" data-us="" bind:this={root} data-shown={view.shown ? '' : undefined} class={className} style:--weeks={view.weeks}>
  <div data-slot="heatmap-chart-scroll">
    <div data-slot="heatmap-chart-months" aria-hidden="true">
      {#each view.months as m (m.id)}
        <span style:--col={m.col}>{m.label}</span>
      {/each}
    </div>
    <div data-slot="heatmap-chart-body">
      <div data-slot="heatmap-chart-days" aria-hidden="true">
        <span></span>
        <span>Mon</span>
        <span></span>
        <span>Wed</span>
        <span></span>
        <span>Fri</span>
        <span></span>
      </div>
      <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
      <div data-slot="heatmap-chart-plot" tabindex="0" role="application" aria-roledescription="chart" aria-label={view.summary}>
        {#each view.cells as c (c.id)}
          <span data-slot="heatmap-chart-cell" aria-hidden="true" data-level={c.level} data-active={c.active ? '' : undefined} style:--col={c.col} style:--row={c.row} style:--p={c.p} style:--delay={c.delay}></span>
        {/each}
        {#if view.tip}
          <div data-slot="heatmap-chart-tip" aria-hidden="true" data-side={view.tip?.side ?? 'right'} style:--col={view.tip?.col ?? 1} style:--row={view.tip?.row ?? 1}>
            <b>{view.tip?.text ?? ''}</b>
            <small>{view.tip?.date ?? ''}</small>
          </div>
        {/if}
      </div>
    </div>
  </div>
  <figcaption data-slot="heatmap-chart-footer">
    <span>{view.total}</span>
    <span data-slot="heatmap-chart-key" aria-hidden="true">
      Less
      {#each view.scale as k (k.id)}
        <i style:--p={k.p}></i>
      {/each}
      More
    </span>
  </figcaption>
</figure>
