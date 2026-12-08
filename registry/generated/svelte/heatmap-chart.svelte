<script lang="ts">
  // Generated from registry/heatmap-chart/heatmap-chart.spec.mjs: edit the spec, then run `pnpm generate`.
  // Days as a grid of weeks shaded by value, like a contribution graph: columns ripple in, and the day under the pointer or the arrow keys shows its date and value.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createHeatmapChart, type HeatDatum } from '@uiverse/core/heatmap-chart'

  let { data, unit, levels, format }: {
    data: HeatDatum[]
    unit?: string
    levels?: number
    format?: Intl.NumberFormatOptions
  } = $props()

  const controller = createHeatmapChart({
    data: untrack(() => data),
    unit: untrack(() => unit),
    levels: untrack(() => levels),
    format: untrack(() => format),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setData(data))
  $effect(() => controller.setUnit(unit))
  $effect(() => controller.setLevels(levels))
  $effect(() => controller.setFormat(format))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<figure data-slot="heatmap-chart" bind:this={root} data-shown={state.shown ? '' : undefined} style:--weeks={state.weeks}>
  <div data-slot="heatmap-chart-scroll">
    <div data-slot="heatmap-chart-months" aria-hidden="true">
      {#each state.months as m (m.id)}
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
      <div data-slot="heatmap-chart-plot" tabindex="0" role="img" aria-label={state.summary}>
        {#each state.cells as c (c.id)}
          <span data-slot="heatmap-chart-cell" aria-hidden="true" data-level={c.level} data-active={c.active ? '' : undefined} style:--col={c.col} style:--row={c.row} style:--p={c.p} style:--delay={c.delay}></span>
        {/each}
        {#if state.tip}
          <div data-slot="heatmap-chart-tip" aria-hidden="true" data-side={state.tip?.side ?? 'right'} style:--col={state.tip?.col ?? 1} style:--row={state.tip?.row ?? 1}>
            <b>{state.tip?.text ?? ''}</b>
            <small>{state.tip?.date ?? ''}</small>
          </div>
        {/if}
      </div>
    </div>
  </div>
  <figcaption data-slot="heatmap-chart-footer">
    <span>{state.total}</span>
    <span data-slot="heatmap-chart-key" aria-hidden="true">
      Less
      {#each state.scale as k (k.id)}
        <i style:--p={k.p}></i>
      {/each}
      More
    </span>
  </figcaption>
</figure>
