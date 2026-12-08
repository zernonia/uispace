<script lang="ts">
  // Generated from registry/scatter-chart/scatter-chart.spec.mjs: edit the spec, then run `pnpm generate`.
  // Points on two value axes, sized by a third: they pop in one by one, glide to new positions, fade when their series is hidden, and the nearest one shows its values.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createScatterChart, type ChartSeries, type ScatterPoint } from '@uiverse/core/scatter-chart'

  let { series, points, xLabel, yLabel, format }: {
    series: ChartSeries[]
    points: ScatterPoint[]
    xLabel?: string
    yLabel?: string
    format?: Intl.NumberFormatOptions
  } = $props()

  const controller = createScatterChart({
    series: untrack(() => series),
    points: untrack(() => points),
    xLabel: untrack(() => xLabel),
    yLabel: untrack(() => yLabel),
    format: untrack(() => format),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setSeries(series))
  $effect(() => controller.setPoints(points))
  $effect(() => controller.setXLabel(xLabel))
  $effect(() => controller.setYLabel(yLabel))
  $effect(() => controller.setFormat(format))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<figure data-slot="scatter-chart" bind:this={root}>
  <div data-slot="scatter-chart-legend" role="group" aria-label="Series">
    {#each state.legend as l (l.id)}
      <button type="button" data-slot="scatter-chart-legend-item" aria-pressed={l.on ? 'true' : 'false'} onclick={() => controller.toggle(l.id)} style:--c={l.color}>
        <span data-slot="scatter-chart-swatch" aria-hidden="true"></span>
        {l.label}
      </button>
    {/each}
  </div>
  <div data-slot="scatter-chart-frame">
    {#if state.yLabel}
      <span data-slot="scatter-chart-y-label" aria-hidden="true">{state.yLabel}</span>
    {/if}
    <div data-slot="scatter-chart-plot" tabindex="0" role="img" aria-label={state.summary}>
      {#each state.yTicks as t (t.id)}
        <span data-slot="scatter-chart-y-tick" aria-hidden="true" style:--at={t.at + '%'}>{t.label}</span>
      {/each}
      {#each state.xTicks as t (t.id)}
        <span data-slot="scatter-chart-x-tick" aria-hidden="true" style:--at={t.at + '%'}>{t.label}</span>
      {/each}
      {#each state.dots as d (d.id)}
        <span data-slot="scatter-chart-dot" aria-hidden="true" data-on={d.on ? '' : undefined} data-active={d.active ? '' : undefined} style:--x={d.x} style:--y={d.y} style:--s={d.s} style:--c={d.color} style:--i={d.index}></span>
      {/each}
      {#if state.tip}
        <div data-slot="scatter-chart-tip" aria-hidden="true" data-side={state.tip?.side ?? 'right'} style:--x={state.tip?.x ?? '0%'} style:--y={state.tip?.y ?? '0%'}>
          <b>{state.tip?.label ?? ''}</b>
          <span>{state.tip?.xText ?? ''}</span>
          <span>{state.tip?.yText ?? ''}</span>
        </div>
      {/if}
    </div>
  </div>
  {#if state.xLabel}
    <p data-slot="scatter-chart-x-label" aria-hidden="true">{state.xLabel}</p>
  {/if}
</figure>
