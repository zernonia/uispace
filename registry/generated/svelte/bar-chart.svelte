<script lang="ts">
  // Generated from registry/bar-chart/bar-chart.spec.mjs: edit the spec, then run `pnpm generate`.
  // Bars that grow in one after another on a rounded scale, with the value over the bar you point at.
  import { onMount, untrack } from 'svelte'
  import { createBarChart, type ChartDatum } from '@uispace/core/bar-chart'

  let { data, format, class: className }: {
    data: ChartDatum[]
    format?: Intl.NumberFormatOptions
    class?: string
  } = $props()

  const controller = createBarChart({
    data: untrack(() => data),
    format: untrack(() => format),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setData(data))
  $effect(() => controller.setFormat(format))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'bar-chart', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<figure data-slot="bar-chart" data-us="" bind:this={root} class={className}>
  <div data-slot="bar-chart-grid" aria-hidden="true">
    {#each view.ticks as tick (tick.id)}
      <span data-slot="bar-chart-tick">{tick.label}</span>
    {/each}
  </div>
  <div data-slot="bar-chart-bars" role="list">
    {#each view.bars as bar (bar.id)}
      <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
      <div data-slot="bar-chart-col" role="listitem" tabindex="0" aria-label={bar.aria} style:--pct={bar.pct} style:--i={bar.index}>
        <span data-slot="bar-chart-bar" aria-hidden="true"><span data-slot="bar-chart-value">{bar.value}</span></span>
        <span data-slot="bar-chart-label" aria-hidden="true">{bar.label}</span>
      </div>
    {/each}
  </div>
</figure>
