<script lang="ts">
  // Generated from registry/composed-chart/composed-chart.spec.mjs: edit the spec, then run `pnpm generate`.
  // Bars, lines and areas on one axis: everything grows from the baseline and morphs to new data, hiding a series re-flows the rest, and the column under the pointer lists every value.
  import { onMount, untrack } from 'svelte'
  import { createComposedChart, type ComposedSeries, type ChartRow } from '@uispace/core/composed-chart'

  let { series, data, curve, format, class: className }: {
    series: ComposedSeries[]
    data: ChartRow[]
    curve?: 'smooth' | 'linear'
    format?: Intl.NumberFormatOptions
    class?: string
  } = $props()

  const controller = createComposedChart({
    series: untrack(() => series),
    data: untrack(() => data),
    curve: untrack(() => curve),
    format: untrack(() => format),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setSeries(series))
  $effect(() => controller.setData(data))
  $effect(() => controller.setCurve(curve))
  $effect(() => controller.setFormat(format))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'composed-chart', controller: controller, agent: {'actions':{'toggle':'Hide or show one series: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<figure data-slot="composed-chart" data-us="" bind:this={root} class={className}>
  <div data-slot="composed-chart-legend" role="group" aria-label="Series">
    {#each view.legend as l (l.id)}
      <button type="button" data-slot="composed-chart-legend-item" data-kind={l.kind} aria-pressed={l.on ? 'true' : 'false'} onclick={() => controller.toggle(l.id)} style:--c={l.color}>
        <span data-slot="composed-chart-swatch" aria-hidden="true"></span>
        {l.label}
      </button>
    {/each}
  </div>
  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
  <div data-slot="composed-chart-plot" tabindex="0" role="application" aria-roledescription="chart" aria-label={view.summary} style:--bars={view.barCount}>
    {#each view.ticks as tick (tick.id)}
      <span data-slot="composed-chart-tick" aria-hidden="true" style:--y={tick.y + '%'}>{tick.label}</span>
    {/each}
    <div data-slot="composed-chart-groups" aria-hidden="true">
      {#each view.groups as g (g.id)}
        <div data-slot="composed-chart-group" data-active={g.active ? '' : undefined}>
          <div data-slot="composed-chart-bars">
            {#each g.bars as b (b.id)}
              <span data-slot="composed-chart-bar" data-off={b.on ? undefined : ''} style:--c={b.color} style:--top={b.top} style:--h={b.h} style:--j={b.index}></span>
            {/each}
          </div>
          <span data-slot="composed-chart-label" data-edge={g.edge}>{g.label}</span>
        </div>
      {/each}
    </div>
    <svg data-slot="composed-chart-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        {#each view.lines as p (p.id)}
          <linearGradient x1="0" y1="0" x2="0" y2="1" id={p.grad} style:--c={p.color}>
            <stop data-slot="composed-chart-stop-top" offset="0"></stop>
            <stop data-slot="composed-chart-stop-bottom" offset="1"></stop>
          </linearGradient>
        {/each}
      </defs>
      {#each view.lines as p (p.id)}
        <g data-slot="composed-chart-series" data-off={p.on ? undefined : ''} data-dashed={p.dashed ? '' : undefined} style:--c={p.color}>
          {#if p.area}
            <path data-slot="composed-chart-area" d={p.area} fill={p.fill}></path>
          {/if}
          <path data-slot="composed-chart-line" d={p.line}></path>
        </g>
      {/each}
    </svg>
    <div data-slot="composed-chart-dots" aria-hidden="true">
      {#each view.lines as p (p.id)}
        <div data-slot="composed-chart-dot-row" data-off={p.on ? undefined : ''} style:--c={p.color}>
          {#each p.dots as d (d.id)}
            <span data-slot="composed-chart-dot" data-active={d.active ? '' : undefined} style:--x={d.x} style:--y={d.y}></span>
          {/each}
        </div>
      {/each}
    </div>
    {#if view.tip}
      <div data-slot="composed-chart-tip" aria-hidden="true" data-side={view.tip?.side ?? 'right'} style:--x={(view.tip?.x ?? 0) + '%'}>
        <small>{view.tip?.label ?? ''}</small>
        {#each (view.tip?.rows ?? []) as r (r.id)}
          <p data-slot="composed-chart-tip-row" style:--c={r.color}>
            <i aria-hidden="true"></i>
            <span>{r.label}</span>
            <b>{r.value}</b>
          </p>
        {/each}
      </div>
    {/if}
  </div>
</figure>
