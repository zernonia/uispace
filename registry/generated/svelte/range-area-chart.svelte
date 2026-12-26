<script lang="ts">
  // Generated from registry/range-area-chart/range-area-chart.spec.mjs: edit the spec, then run `pnpm generate`.
  // A band from low to high with a line through the typical value: the band opens out from its middle, morphs to new data, and the point under the pointer shows its range.
  import { onMount, untrack } from 'svelte'
  import { createRangeAreaChart, type RangePoint } from '@uispace/core/range-area-chart'

  let { data, label, curve, format, class: className }: {
    data: RangePoint[]
    label?: string
    curve?: 'smooth' | 'linear'
    format?: Intl.NumberFormatOptions
    class?: string
  } = $props()

  const controller = createRangeAreaChart({
    data: untrack(() => data),
    label: untrack(() => label),
    curve: untrack(() => curve),
    format: untrack(() => format),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setData(data))
  $effect(() => controller.setLabel(label))
  $effect(() => controller.setCurve(curve))
  $effect(() => controller.setFormat(format))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'range-area-chart', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<figure data-slot="range-area-chart" data-us="" bind:this={root} class={className}>
  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
  <div data-slot="range-area-chart-plot" tabindex="0" role="application" aria-roledescription="chart" aria-label={view.summary}>
    {#each view.ticks as tick (tick.id)}
      <span data-slot="range-area-chart-tick" aria-hidden="true" style:--y={tick.y + '%'}>{tick.label}</span>
    {/each}
    <svg data-slot="range-area-chart-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <path data-slot="range-area-chart-band" d={view.band}></path>
      <path data-slot="range-area-chart-edge" d={view.upper}></path>
      <path data-slot="range-area-chart-edge" d={view.lower}></path>
      {#if view.line}
        <path data-slot="range-area-chart-line" d={view.line}></path>
      {/if}
    </svg>
    {#if view.tip}
      <div data-slot="range-area-chart-cursor" aria-hidden="true" data-side={view.tip?.side ?? 'right'} style:--x={(view.tip?.x ?? 0) + '%'}>
        <span data-slot="range-area-chart-span" style:--hi={view.tip?.hi ?? '0%'} style:--lo={view.tip?.lo ?? '0%'}></span>
        {#if view.tip?.mid}
          <span data-slot="range-area-chart-dot" style:--y={view.tip?.mid ?? '0%'}></span>
        {/if}
        <div data-slot="range-area-chart-tip">
          <small>{view.tip?.label ?? ''}</small>
          <b>{view.tip?.range ?? ''}</b>
          {#if view.tip?.value}
            <span>{(view.tip?.name ?? '') + ' ' + (view.tip?.value ?? '')}</span>
          {/if}
        </div>
      </div>
    {/if}
  </div>
  <div data-slot="range-area-chart-labels" aria-hidden="true">
    {#each view.labels as l (l.id)}
      <span data-slot="range-area-chart-label" data-edge={l.edge} data-minor={l.minor ? '' : undefined} style:--x={l.x + '%'}>{l.label}</span>
    {/each}
  </div>
</figure>
