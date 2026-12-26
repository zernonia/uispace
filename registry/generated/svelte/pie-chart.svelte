<script lang="ts">
  // Generated from registry/pie-chart/pie-chart.spec.mjs: edit the spec, then run `pnpm generate`.
  // Slices open like a fan as the chart appears and re-divide smoothly on new data; pointing at a slice or its entry pulls it out and shows its share.
  import { onMount, untrack } from 'svelte'
  import { createPieChart, type PieDatum } from '@uispace/core/pie-chart'

  let { data, format, class: className }: {
    data: PieDatum[]
    format?: Intl.NumberFormatOptions
    class?: string
  } = $props()

  const controller = createPieChart({
    data: untrack(() => data),
    format: untrack(() => format),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setData(data))
  $effect(() => controller.setFormat(format))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'pie-chart', controller: controller, agent: {'actions':{'highlight':'Pull out one slice and show its share by its index; -1 clears it.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<figure data-slot="pie-chart" data-us="" bind:this={root} class={className}>
  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
  <div data-slot="pie-chart-plot" tabindex="0" role="application" aria-roledescription="chart" aria-label={view.summary}>
    <svg data-slot="pie-chart-svg" viewBox="0 0 200 200" aria-hidden="true">
      {#each view.slices as s (s.id)}
        <path data-slot="pie-chart-slice" d={s.path} data-active={s.active ? '' : undefined} data-dim={s.dim ? '' : undefined} style:--c={s.color} style:--dx={s.dx} style:--dy={s.dy}></path>
      {/each}
    </svg>
    {#if view.tip}
      <div data-slot="pie-chart-tip" aria-hidden="true">
        <small>{view.tip?.label ?? ''}</small>
        <b>{view.tip?.share ?? ''}</b>
        <span>{view.tip?.value ?? ''}</span>
      </div>
    {/if}
  </div>
  <ul data-slot="pie-chart-legend">
    {#each view.slices as s (s.id)}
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
