<script lang="ts">
  // Generated from registry/line-chart/line-chart.spec.mjs: edit the spec, then run `pnpm generate`.
  // A line that draws itself in over a soft area, with a crosshair and value that follow the pointer or the arrow keys.
  import { onMount, untrack } from 'svelte'
  import { createLineChart, type ChartDatum } from '@uispace/core/line-chart'

  let { data, format, class: className }: {
    data: ChartDatum[]
    format?: Intl.NumberFormatOptions
    class?: string
  } = $props()

  const controller = createLineChart({
    data: untrack(() => data),
    format: untrack(() => format),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setData(data))
  $effect(() => controller.setFormat(format))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'line-chart', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<figure data-slot="line-chart" data-us="" bind:this={root} class={className}>
  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
  <div data-slot="line-chart-plot" tabindex="0" role="application" aria-roledescription="chart" aria-label={view.summary}>
    {#each view.ticks as tick (tick.id)}
      <span data-slot="line-chart-tick" aria-hidden="true" style:--y={tick.y + '%'}>{tick.label}</span>
    {/each}
    <svg data-slot="line-chart-svg" viewBox="0 0 600 240" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient x1="0" y1="0" x2="0" y2="1" id={view.grad}>
          <stop data-slot="line-chart-stop-top" offset="0"></stop>
          <stop data-slot="line-chart-stop-bottom" offset="1"></stop>
        </linearGradient>
      </defs>
      <path data-slot="line-chart-area" d={view.area} fill={view.fill}></path>
      <path data-slot="line-chart-line" d={view.line}></path>
    </svg>
    {#if view.tip}
      <div data-slot="line-chart-cursor" aria-hidden="true" style:--x={(view.tip?.x ?? 0) + '%'} style:--y={(view.tip?.y ?? 0) + '%'}>
        <span data-slot="line-chart-dot"></span>
        <span data-slot="line-chart-tip">
          <small>{view.tip?.label ?? ''}</small>
          <b>{view.tip?.value ?? ''}</b>
        </span>
      </div>
    {/if}
  </div>
  <div data-slot="line-chart-labels" aria-hidden="true">
    {#each view.labels as l (l.id)}
      <span data-slot="line-chart-label" style:--x={l.x + '%'}>{l.label}</span>
    {/each}
  </div>
</figure>
