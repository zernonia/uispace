<script lang="ts">
  // Generated from registry/candlestick-chart/candlestick-chart.spec.mjs: edit the spec, then run `pnpm generate`.
  // Open, high, low and close per period with volume underneath: candles grow out of their opening price in turn, and a crosshair tags the close on the axis with all four prices and the change.
  import { onMount, untrack } from 'svelte'
  import { createCandlestickChart, type Candle } from '@uispace/core/candlestick-chart'

  let { data, format, class: className }: {
    data: Candle[]
    format?: Intl.NumberFormatOptions
    class?: string
  } = $props()

  const controller = createCandlestickChart({
    data: untrack(() => data),
    format: untrack(() => format),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setData(data))
  $effect(() => controller.setFormat(format))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'candlestick-chart', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<figure data-slot="candlestick-chart" data-us="" bind:this={root} class={className}>
  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
  <div data-slot="candlestick-chart-plot" tabindex="0" role="application" aria-roledescription="chart" aria-label={view.summary}>
    {#each view.ticks as tick (tick.id)}
      <span data-slot="candlestick-chart-tick" aria-hidden="true" style:--y={tick.y + '%'}>{tick.label}</span>
    {/each}
    <div data-slot="candlestick-chart-candles" aria-hidden="true">
      {#each view.candles as c (c.id)}
        <div data-slot="candlestick-chart-candle" data-up={c.up ? '' : undefined} data-active={c.active ? '' : undefined} data-dim={c.dim ? '' : undefined} style:--i={c.index}>
          {#if c.vol}
            <span data-slot="candlestick-chart-volume" style:--v={c.vol}></span>
          {/if}
          <span data-slot="candlestick-chart-wick" style:--top={c.wickTop} style:--h={c.wickH}></span>
          <span data-slot="candlestick-chart-body" style:--top={c.top} style:--h={c.h}></span>
          <span data-slot="candlestick-chart-label" data-minor={c.minor ? '' : undefined}>{c.label}</span>
        </div>
      {/each}
    </div>
    {#if view.tip}
      <div data-slot="candlestick-chart-cross" aria-hidden="true" data-side={view.tip?.side ?? 'right'} data-up={view.tip?.up ? '' : undefined} style:--x={(view.tip?.x ?? 0) + '%'} style:--y={(view.tip?.y ?? 0) + '%'}>
        <span data-slot="candlestick-chart-price">{view.tip?.price ?? ''}</span>
        <div data-slot="candlestick-chart-tip">
          <small>{view.tip?.label ?? ''}</small>
          {#each (view.tip?.rows ?? []) as r (r.id)}
            <p data-slot="candlestick-chart-tip-row"><span>{r.label}</span><b>{r.value}</b></p>
          {/each}
          <em>{view.tip?.change ?? ''}</em>
          {#if view.tip?.volume}
            <span data-slot="candlestick-chart-tip-volume">{'Volume ' + (view.tip?.volume ?? '')}</span>
          {/if}
        </div>
      </div>
    {/if}
  </div>
</figure>
