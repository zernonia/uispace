<script lang="ts">
  // Generated from registry/radar-chart/radar-chart.spec.mjs: edit the spec, then run `pnpm generate`.
  // Series as shapes over shared axes: they grow out from the centre, morph to new data, hide from the legend, and the axis under the pointer shows each value.
  import { onMount, untrack } from 'svelte'
  import { createRadarChart, type ChartSeries, type ChartRow } from '@uispace/core/radar-chart'

  let { series, data, max, format, class: className }: {
    series: ChartSeries[]
    data: ChartRow[]
    max?: number
    format?: Intl.NumberFormatOptions
    class?: string
  } = $props()

  const controller = createRadarChart({
    series: untrack(() => series),
    data: untrack(() => data),
    max: untrack(() => max),
    format: untrack(() => format),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setSeries(series))
  $effect(() => controller.setData(data))
  $effect(() => controller.setMax(max))
  $effect(() => controller.setFormat(format))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'radar-chart', controller: controller, agent: {'actions':{'toggle':'Hide or show one series: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<figure data-slot="radar-chart" data-us="" bind:this={root} class={className}>
  <div data-slot="radar-chart-legend" role="group" aria-label="Series">
    {#each view.legend as l (l.id)}
      <button type="button" data-slot="radar-chart-legend-item" aria-pressed={l.on ? 'true' : 'false'} onclick={() => controller.toggle(l.id)} style:--c={l.color}>
        <span data-slot="radar-chart-swatch" aria-hidden="true"></span>
        {l.label}
      </button>
    {/each}
  </div>
  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
  <div data-slot="radar-chart-plot" tabindex="0" role="application" aria-roledescription="chart" aria-label={view.summary}>
    <svg data-slot="radar-chart-svg" viewBox="0 0 200 200" aria-hidden="true">
      {#each view.rings as r (r.id)}
        <polygon data-slot="radar-chart-ring" points={r.points}></polygon>
      {/each}
      {#each view.spokes as s (s.id)}
        <line data-slot="radar-chart-spoke" x1="100" y1="100" x2={s.x2} y2={s.y2}></line>
      {/each}
      {#each view.shapes as sh (sh.id)}
        <g data-slot="radar-chart-shape" data-off={sh.on ? undefined : ''} style:--c={sh.color}>
          <polygon points={sh.points}></polygon>
          {#each sh.dots as d (d.id)}
            <circle data-slot="radar-chart-dot" r="3" cx={d.cx} cy={d.cy} data-active={d.active ? '' : undefined}></circle>
          {/each}
        </g>
      {/each}
    </svg>
    {#each view.axes as a (a.id)}
      <span data-slot="radar-chart-axis" aria-hidden="true" data-align={a.align} data-active={a.active ? '' : undefined} style:--x={a.x} style:--y={a.y}>{a.label}</span>
    {/each}
    {#if view.tip}
      <div data-slot="radar-chart-tip" aria-hidden="true">
        <small>{view.tip?.label ?? ''}</small>
        {#each (view.tip?.rows ?? []) as r (r.id)}
          <p data-slot="radar-chart-tip-row" style:--c={r.color}>
            <i aria-hidden="true"></i>
            <span>{r.label}</span>
            <b>{r.value}</b>
          </p>
        {/each}
      </div>
    {/if}
  </div>
</figure>
