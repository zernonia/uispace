<script lang="ts">
  // Generated from registry/column-chart/column-chart.spec.mjs: edit the spec, then run `pnpm generate`.
  // Columns for several series, grouped or stacked: they grow in turn, spring to new values, re-flow when a series is hidden, and show every value for the group under the pointer.
  import { onMount, untrack } from 'svelte'
  import { createColumnChart, type ChartSeries, type ChartRow } from '@uispace/core/column-chart'

  let { series, data, stacked, format, class: className }: {
    series: ChartSeries[]
    data: ChartRow[]
    stacked?: boolean
    format?: Intl.NumberFormatOptions
    class?: string
  } = $props()

  const controller = createColumnChart({
    series: untrack(() => series),
    data: untrack(() => data),
    stacked: untrack(() => stacked),
    format: untrack(() => format),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setSeries(series))
  $effect(() => controller.setData(data))
  $effect(() => controller.setStacked(stacked))
  $effect(() => controller.setFormat(format))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'column-chart', controller: controller, agent: {'actions':{'toggle':'Hide or show one series: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<figure data-slot="column-chart" data-us="" bind:this={root} data-stacked={view.stacked ? '' : undefined} class={className}>
  <div data-slot="column-chart-legend" role="group" aria-label="Series">
    {#each view.legend as l (l.id)}
      <button type="button" data-slot="column-chart-legend-item" aria-pressed={l.on ? 'true' : 'false'} onclick={() => controller.toggle(l.id)} style:--c={l.color}>
        <span data-slot="column-chart-swatch" aria-hidden="true"></span>
        {l.label}
      </button>
    {/each}
  </div>
  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
  <div data-slot="column-chart-plot" tabindex="0" role="application" aria-roledescription="chart" aria-label={view.summary}>
    {#each view.ticks as tick (tick.id)}
      <span data-slot="column-chart-tick" aria-hidden="true" style:--y={tick.y + '%'}>{tick.label}</span>
    {/each}
    <div data-slot="column-chart-groups" aria-hidden="true">
      {#each view.groups as g (g.id)}
        <div data-slot="column-chart-group" data-active={g.active ? '' : undefined} data-dim={g.dim ? '' : undefined} style:--i={g.index}>
          <div data-slot="column-chart-bars">
            {#each g.bars as b (b.id)}
              <span data-slot="column-chart-bar" data-off={b.on ? undefined : ''} style:--c={b.color} style:--h={b.h} style:--b={b.b} style:--j={b.index}></span>
            {/each}
          </div>
          <span data-slot="column-chart-label">{g.label}</span>
        </div>
      {/each}
    </div>
    {#if view.tip}
      <div data-slot="column-chart-tip" aria-hidden="true" data-side={view.tip?.side ?? 'right'} style:--x={(view.tip?.x ?? 0) + '%'}>
        <small>{view.tip?.label ?? ''}</small>
        {#each (view.tip?.rows ?? []) as r (r.id)}
          <p data-slot="column-chart-tip-row" style:--c={r.color}>
            <i aria-hidden="true"></i>
            <span>{r.label}</span>
            <b>{r.value}</b>
          </p>
        {/each}
      </div>
    {/if}
  </div>
</figure>
