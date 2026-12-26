<script lang="ts">
  // Generated from registry/box-plot-chart/box-plot-chart.spec.mjs: edit the spec, then run `pnpm generate`.
  // The spread of each group: quartile boxes open out from the median, whiskers reach the furthest points within range, outliers sit as dots, and the group under the pointer lists its five numbers.
  import { onMount, untrack } from 'svelte'
  import { createBoxPlotChart, type BoxGroup } from '@uispace/core/box-plot-chart'

  let { data, label, format, class: className }: {
    data: BoxGroup[]
    label?: string
    format?: Intl.NumberFormatOptions
    class?: string
  } = $props()

  const controller = createBoxPlotChart({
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
    Reflect.set(root, Symbol.for('uispace'), { name: 'box-plot-chart', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<figure data-slot="box-plot-chart" data-us="" bind:this={root} class={className}>
  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
  <div data-slot="box-plot-chart-plot" tabindex="0" role="application" aria-roledescription="chart" aria-label={view.summary}>
    {#each view.ticks as tick (tick.id)}
      <span data-slot="box-plot-chart-tick" aria-hidden="true" style:--y={tick.y + '%'}>{tick.label}</span>
    {/each}
    <div data-slot="box-plot-chart-groups" aria-hidden="true">
      {#each view.boxes as b (b.id)}
        <div data-slot="box-plot-chart-group" data-active={b.active ? '' : undefined} data-dim={b.dim ? '' : undefined} style:--c={b.color} style:--i={b.index} style:--max={b.max} style:--q3={b.q3} style:--median={b.median} style:--q1={b.q1} style:--min={b.min}>
          <span data-slot="box-plot-chart-whisker"></span>
          <span data-slot="box-plot-chart-box"></span>
          <span data-slot="box-plot-chart-median"></span>
          {#each b.outliers as o (o.id)}
            <span data-slot="box-plot-chart-outlier" style:--y={o.y}></span>
          {/each}
          <span data-slot="box-plot-chart-label">{b.label}</span>
        </div>
      {/each}
    </div>
    {#if view.tip}
      <div data-slot="box-plot-chart-tip" aria-hidden="true" data-side={view.tip?.side ?? 'right'} style:--x={(view.tip?.x ?? 0) + '%'}>
        <small>{view.tip?.label ?? ''}</small>
        {#each (view.tip?.rows ?? []) as r (r.id)}
          <p data-slot="box-plot-chart-tip-row"><span>{r.label}</span><b>{r.value}</b></p>
        {/each}
        {#if view.tip?.extra}
          <em>{view.tip?.extra ?? ''}</em>
        {/if}
      </div>
    {/if}
  </div>
  {#if view.label}
    <figcaption data-slot="box-plot-chart-caption">{view.label}</figcaption>
  {/if}
</figure>
