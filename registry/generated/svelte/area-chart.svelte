<script lang="ts">
  // Generated from registry/area-chart/area-chart.spec.mjs: edit the spec, then run `pnpm generate`.
  // Series as soft areas, stacked or overlapping: they grow from the baseline, morph to new data, hide from the legend, and a crosshair glides between points.
  import { onMount, untrack } from 'svelte'
  import { createAreaChart, type ChartSeries, type ChartRow } from '@uispace/core/area-chart'

  let { series, data, stacked, curve, format, class: className }: {
    series: ChartSeries[]
    data: ChartRow[]
    stacked?: boolean
    curve?: 'smooth' | 'linear'
    format?: Intl.NumberFormatOptions
    class?: string
  } = $props()

  const controller = createAreaChart({
    series: untrack(() => series),
    data: untrack(() => data),
    stacked: untrack(() => stacked),
    curve: untrack(() => curve),
    format: untrack(() => format),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setSeries(series))
  $effect(() => controller.setData(data))
  $effect(() => controller.setStacked(stacked))
  $effect(() => controller.setCurve(curve))
  $effect(() => controller.setFormat(format))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'area-chart', controller: controller, agent: {'actions':{'toggle':'Hide or show one series: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<figure data-slot="area-chart" data-us="" bind:this={root} class={className}>
  <div data-slot="area-chart-legend" role="group" aria-label="Series">
    {#each view.legend as l (l.id)}
      <button type="button" data-slot="area-chart-legend-item" aria-pressed={l.on ? 'true' : 'false'} onclick={() => controller.toggle(l.id)} style:--c={l.color}>
        <span data-slot="area-chart-swatch" aria-hidden="true"></span>
        {l.label}
      </button>
    {/each}
  </div>
  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
  <div data-slot="area-chart-plot" tabindex="0" role="application" aria-roledescription="chart" aria-label={view.summary}>
    {#each view.ticks as tick (tick.id)}
      <span data-slot="area-chart-tick" aria-hidden="true" style:--y={tick.y + '%'}>{tick.label}</span>
    {/each}
    <svg data-slot="area-chart-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        {#each view.paths as p (p.id)}
          <linearGradient x1="0" y1="0" x2="0" y2="1" id={p.grad} style:--c={p.color}>
            <stop data-slot="area-chart-stop-top" offset="0"></stop>
            <stop data-slot="area-chart-stop-bottom" offset="1"></stop>
          </linearGradient>
        {/each}
      </defs>
      {#each view.paths as p (p.id)}
        <g data-slot="area-chart-series" data-off={p.on ? undefined : ''} style:--c={p.color}>
          <path data-slot="area-chart-area" d={p.area} fill={p.fill}></path>
          <path data-slot="area-chart-line" d={p.line}></path>
        </g>
      {/each}
    </svg>
    {#if view.tip}
      <div data-slot="area-chart-cursor" aria-hidden="true" data-side={view.tip?.side ?? 'right'} style:--x={(view.tip?.x ?? 0) + '%'}>
        {#each (view.tip?.rows ?? []) as r (r.id)}
          <span data-slot="area-chart-dot" style:--y={r.y + '%'} style:--c={r.color}></span>
        {/each}
        <div data-slot="area-chart-tip">
          <small>{view.tip?.label ?? ''}</small>
          {#each (view.tip?.rows ?? []) as r (r.id)}
            <p data-slot="area-chart-tip-row" style:--c={r.color}>
              <i aria-hidden="true"></i>
              <span>{r.label}</span>
              <b>{r.value}</b>
            </p>
          {/each}
        </div>
      </div>
    {/if}
  </div>
  <div data-slot="area-chart-labels" aria-hidden="true">
    {#each view.labels as l (l.id)}
      <span data-slot="area-chart-label" data-edge={l.edge} data-minor={l.minor ? '' : undefined} style:--x={l.x + '%'}>{l.label}</span>
    {/each}
  </div>
</figure>
