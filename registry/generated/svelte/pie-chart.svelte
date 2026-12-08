<script lang="ts">
  // Generated from registry/pie-chart/pie-chart.spec.mjs: edit the spec, then run `pnpm generate`.
  // Slices open like a fan as the chart appears and re-divide smoothly on new data; pointing at a slice or its entry pulls it out and shows its share.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createPieChart, type PieDatum } from '@uiverse/core/pie-chart'

  let { data, format }: {
    data: PieDatum[]
    format?: Intl.NumberFormatOptions
  } = $props()

  const controller = createPieChart({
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

<figure data-slot="pie-chart" bind:this={root}>
  <div data-slot="pie-chart-plot" tabindex="0" role="img" aria-label={state.summary}>
    <svg data-slot="pie-chart-svg" viewBox="0 0 200 200" aria-hidden="true">
      {#each state.slices as s (s.id)}
        <path data-slot="pie-chart-slice" d={s.path} data-active={s.active ? '' : undefined} data-dim={s.dim ? '' : undefined} style:--c={s.color} style:--dx={s.dx} style:--dy={s.dy}></path>
      {/each}
    </svg>
    {#if state.tip}
      <div data-slot="pie-chart-tip" aria-hidden="true">
        <small>{state.tip?.label ?? ''}</small>
        <b>{state.tip?.share ?? ''}</b>
        <span>{state.tip?.value ?? ''}</span>
      </div>
    {/if}
  </div>
  <ul data-slot="pie-chart-legend">
    {#each state.slices as s (s.id)}
      <li>
        <button type="button" data-slot="pie-chart-entry" data-active={s.active ? '' : undefined} onpointerenter={() => controller.highlight(s.index)} onpointerleave={() => controller.highlight(-1)} onfocus={() => controller.highlight(s.index)} onblur={() => controller.highlight(-1)} style:--c={s.color}>
          <i aria-hidden="true"></i>
          <span>{s.label}</span>
          <b>{s.share}</b>
        </button>
      </li>
    {/each}
  </ul>
</figure>
