<script lang="ts">
  // Generated from registry/line-chart/line-chart.spec.mjs: edit the spec, then run `pnpm generate`.
  // A line that draws itself in over a soft area, with a crosshair and value that follow the pointer or the arrow keys.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createLineChart, type ChartDatum } from '@uiverse/core/line-chart'

  let { data, format }: {
    data: ChartDatum[]
    format?: Intl.NumberFormatOptions
  } = $props()

  const controller = createLineChart({
    data: untrack(() => data),
    format: untrack(() => format),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setData(data))
  $effect(() => controller.setFormat(format))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<figure data-slot="line-chart" bind:this={root}>
  <div data-slot="line-chart-plot" tabindex="0" role="img" aria-label={state.summary}>
    {#each state.ticks as tick (tick.id)}
      <span data-slot="line-chart-tick" aria-hidden="true" style:--y={tick.y + '%'}>{tick.label}</span>
    {/each}
    <svg data-slot="line-chart-svg" viewBox="0 0 600 240" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient x1="0" y1="0" x2="0" y2="1" id={state.grad}>
          <stop data-slot="line-chart-stop-top" offset="0"></stop>
          <stop data-slot="line-chart-stop-bottom" offset="1"></stop>
        </linearGradient>
      </defs>
      <path data-slot="line-chart-area" d={state.area} fill={state.fill}></path>
      <path data-slot="line-chart-line" d={state.line}></path>
    </svg>
    {#if state.tip}
      <div data-slot="line-chart-cursor" aria-hidden="true" style:--x={(state.tip?.x ?? 0) + '%'} style:--y={(state.tip?.y ?? 0) + '%'}>
        <span data-slot="line-chart-dot"></span>
        <span data-slot="line-chart-tip">
          <small>{state.tip?.label ?? ''}</small>
          <b>{state.tip?.value ?? ''}</b>
        </span>
      </div>
    {/if}
  </div>
  <div data-slot="line-chart-labels" aria-hidden="true">
    {#each state.labels as l (l.id)}
      <span data-slot="line-chart-label" style:--x={l.x + '%'}>{l.label}</span>
    {/each}
  </div>
</figure>
