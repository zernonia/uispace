<script lang="ts">
  // Generated from registry/scatter-chart/scatter-chart.spec.mjs: edit the spec, then run `pnpm generate`.
  // Points on two value axes, sized by a third: they pop in one by one, glide to new positions, fade when their series is hidden, and the nearest one shows its values.
  import { onMount, untrack } from 'svelte'
  import { createScatterChart, type ChartSeries, type ScatterPoint } from '@uispace/core/scatter-chart'

  let { series, points, xLabel, yLabel, format, class: className }: {
    series: ChartSeries[]
    points: ScatterPoint[]
    xLabel?: string
    yLabel?: string
    format?: Intl.NumberFormatOptions
    class?: string
  } = $props()

  const controller = createScatterChart({
    series: untrack(() => series),
    points: untrack(() => points),
    xLabel: untrack(() => xLabel),
    yLabel: untrack(() => yLabel),
    format: untrack(() => format),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setSeries(series))
  $effect(() => controller.setPoints(points))
  $effect(() => controller.setXLabel(xLabel))
  $effect(() => controller.setYLabel(yLabel))
  $effect(() => controller.setFormat(format))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'scatter-chart', controller: controller, agent: {'actions':{'toggle':'Hide or show one series: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<figure data-slot="scatter-chart" data-us="" bind:this={root} class={className}>
  <div data-slot="scatter-chart-legend" role="group" aria-label="Series">
    {#each view.legend as l (l.id)}
      <button type="button" data-slot="scatter-chart-legend-item" aria-pressed={l.on ? 'true' : 'false'} onclick={() => controller.toggle(l.id)} style:--c={l.color}>
        <span data-slot="scatter-chart-swatch" aria-hidden="true"></span>
        {l.label}
      </button>
    {/each}
  </div>
  <div data-slot="scatter-chart-frame">
    {#if view.yLabel}
      <span data-slot="scatter-chart-y-label" aria-hidden="true">{view.yLabel}</span>
    {/if}
    <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
    <div data-slot="scatter-chart-plot" tabindex="0" role="application" aria-roledescription="chart" aria-label={view.summary}>
      {#each view.yTicks as t (t.id)}
        <span data-slot="scatter-chart-y-tick" aria-hidden="true" style:--at={t.at + '%'}>{t.label}</span>
      {/each}
      {#each view.xTicks as t (t.id)}
        <span data-slot="scatter-chart-x-tick" aria-hidden="true" style:--at={t.at + '%'}>{t.label}</span>
      {/each}
      {#each view.dots as d (d.id)}
        <span data-slot="scatter-chart-dot" aria-hidden="true" data-on={d.on ? '' : undefined} data-active={d.active ? '' : undefined} style:--x={d.x} style:--y={d.y} style:--s={d.s} style:--c={d.color} style:--i={d.index}></span>
      {/each}
      {#if view.tip}
        <div data-slot="scatter-chart-tip" aria-hidden="true" data-side={view.tip?.side ?? 'right'} style:--x={view.tip?.x ?? '0%'} style:--y={view.tip?.y ?? '0%'}>
          <b>{view.tip?.label ?? ''}</b>
          <span>{view.tip?.xText ?? ''}</span>
          <span>{view.tip?.yText ?? ''}</span>
        </div>
      {/if}
    </div>
  </div>
  {#if view.xLabel}
    <p data-slot="scatter-chart-x-label" aria-hidden="true">{view.xLabel}</p>
  {/if}
</figure>
