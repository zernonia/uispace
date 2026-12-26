<script lang="ts">
  // Generated from registry/brush-area-chart/brush-area-chart.spec.mjs: edit the spec, then run `pnpm generate`.
  // A long series with a brush: an overview underneath holds a window you drag, resize or draw to choose the range above, the y axis rescales to what is in view, and bands shade a forecast’s bounds.
  import { onMount, untrack } from 'svelte'
  import { createBrushAreaChart, type BrushSeries, type ChartRow } from '@uispace/core/brush-area-chart'

  let { series, data, range, format, onrangechange, class: className }: {
    series: BrushSeries[]
    data: ChartRow[]
    range?: [number, number]
    format?: Intl.NumberFormatOptions
    onrangechange?: (event: { start: number; end: number; from: string; to: string }) => void
    class?: string
  } = $props()

  const controller = createBrushAreaChart({
    series: untrack(() => series),
    data: untrack(() => data),
    range: untrack(() => range),
    format: untrack(() => format),
    onRangeChange: (event) => onrangechange?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setSeries(series))
  $effect(() => controller.setData(data))
  $effect(() => controller.setRange(range))
  $effect(() => controller.setFormat(format))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'brush-area-chart', controller: controller, agent: {'actions':{'zoom':'Show only rows from a start index to an end index.','reset':'Show the whole series again.','toggle':'Hide or show one series: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<figure data-slot="brush-area-chart" data-us="" bind:this={root} data-dragging={view.dragging || undefined} class={className}>
  <div data-slot="brush-area-chart-legend" role="group" aria-label="Series">
    {#each view.legend as l (l.id)}
      <button type="button" data-slot="brush-area-chart-legend-item" aria-pressed={l.on ? 'true' : 'false'} onclick={() => controller.toggle(l.id)} style:--c={l.color}>
        <span data-slot="brush-area-chart-swatch" aria-hidden="true"></span>
        {l.label}
      </button>
    {/each}
  </div>
  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
  <div data-slot="brush-area-chart-plot" tabindex="0" role="application" aria-roledescription="chart" aria-label={view.summary}>
    {#each view.ticks as tick (tick.id)}
      <span data-slot="brush-area-chart-tick" aria-hidden="true" style:--y={tick.y + '%'}>{tick.label}</span>
    {/each}
    <svg data-slot="brush-area-chart-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        {#each view.paths as p (p.id)}
          <linearGradient x1="0" y1="0" x2="0" y2="1" id={p.grad} style:--c={p.color}>
            <stop data-slot="brush-area-chart-stop-top" offset="0"></stop>
            <stop data-slot="brush-area-chart-stop-bottom" offset="1"></stop>
          </linearGradient>
        {/each}
      </defs>
      {#each view.paths as p (p.id)}
        <g data-slot="brush-area-chart-series" data-off={p.on ? undefined : ''} data-dashed={p.dashed ? '' : undefined} style:--c={p.color}>
          {#if p.band}
            <path data-slot="brush-area-chart-band" d={p.band}></path>
          {/if}
          {#if p.area}
            <path data-slot="brush-area-chart-area" d={p.area} fill={p.fill}></path>
          {/if}
          <path data-slot="brush-area-chart-line" d={p.line}></path>
        </g>
      {/each}
    </svg>
    {#if view.tip}
      <div data-slot="brush-area-chart-cursor" aria-hidden="true" data-side={view.tip?.side ?? 'right'} style:--x={(view.tip?.x ?? 0) + '%'}>
        {#each (view.tip?.rows ?? []) as r (r.id)}
          <span data-slot="brush-area-chart-dot" style:--y={r.y} style:--c={r.color}></span>
        {/each}
        <div data-slot="brush-area-chart-tip">
          <small>{view.tip?.label ?? ''}</small>
          {#each (view.tip?.rows ?? []) as r (r.id)}
            <p data-slot="brush-area-chart-tip-row" style:--c={r.color}>
              <i aria-hidden="true"></i>
              <span>{r.label}</span>
              <b>{r.value}</b>
              {#if r.range}
                <em>{r.range}</em>
              {/if}
            </p>
          {/each}
        </div>
      </div>
    {/if}
  </div>
  <div data-slot="brush-area-chart-labels" aria-hidden="true">
    {#each view.labels as l (l.id)}
      <span data-slot="brush-area-chart-label" style:--x={l.x + '%'}>{l.label}</span>
    {/each}
  </div>
  <div data-slot="brush-area-chart-navigator" role="group" aria-label="Range in view" style:--left={view.window.left} style:--width={view.window.width}>
    <svg data-slot="brush-area-chart-mini" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      {#each view.mini as m (m.id)}
        <path data-slot="brush-area-chart-mini-line" d={m.line} data-off={m.on ? undefined : ''} style:--c={m.color}></path>
      {/each}
    </svg>
    <div data-slot="brush-area-chart-window" tabindex="0" role="slider" aria-label="Pan the range" aria-valuemin="0" aria-valuenow={view.window.start} aria-valuemax={view.window.max} aria-valuetext={view.window.from + ' to ' + view.window.to} data-full={view.window.full ? '' : undefined}></div>
    <span data-slot="brush-area-chart-handle" data-edge="start" tabindex="0" role="slider" aria-label="Start of the range" aria-valuemin="0" aria-valuenow={view.window.start} aria-valuemax={view.window.max} aria-valuetext={view.window.from}></span>
    <span data-slot="brush-area-chart-handle" data-edge="end" tabindex="0" role="slider" aria-label="End of the range" aria-valuemin="0" aria-valuenow={view.window.end} aria-valuemax={view.window.max} aria-valuetext={view.window.to}></span>
  </div>
  <p data-slot="brush-area-chart-range" aria-live="polite">
    <span>{view.window.from + ' – ' + view.window.to}</span>
    {#if !view.window.full}
      <button type="button" data-slot="brush-area-chart-reset" onclick={() => controller.reset()}>{'Show all'}</button>
    {/if}
  </p>
</figure>
