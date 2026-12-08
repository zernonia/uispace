<script lang="ts">
  // Generated from registry/funnel-chart/funnel-chart.spec.mjs: edit the spec, then run `pnpm generate`.
  // Stages as bars as wide as their share of the first, growing out from the centre one after another, with the conversion between each pair.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createFunnelChart, type ChartDatum } from '@uiverse/core/funnel-chart'

  let { data, format }: {
    data: ChartDatum[]
    format?: Intl.NumberFormatOptions
  } = $props()

  const controller = createFunnelChart({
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

<figure data-slot="funnel-chart" bind:this={root}>
  <ol data-slot="funnel-chart-stages">
    {#each state.stages as st (st.id)}
      <li data-slot="funnel-chart-stage" style:--i={st.index} style:--w={st.width}>
        {#if st.step}
          <p data-slot="funnel-chart-step"><b>{st.step}</b> continue · {st.drop}</p>
        {/if}
        <div data-slot="funnel-chart-row">
          <span data-slot="funnel-chart-label">{st.label}</span>
          <span data-slot="funnel-chart-track" aria-hidden="true"><span data-slot="funnel-chart-bar"></span></span>
          <span data-slot="funnel-chart-value"><b>{st.value}</b><small>{st.of}</small></span>
        </div>
      </li>
    {/each}
  </ol>
  {#if state.overall}
    <figcaption data-slot="funnel-chart-overall">{state.overall + ' of the first stage reach the last'}</figcaption>
  {/if}
</figure>
