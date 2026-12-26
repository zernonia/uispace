<script lang="ts">
  // Generated from registry/donut-chart/donut-chart.spec.mjs: edit the spec, then run `pnpm generate`.
  // Segments that sweep in around a ring; point at one, or its legend entry, to lift it and see its share in the middle.
  import { onMount, untrack } from 'svelte'
  import { createDonutChart, type DonutDatum } from '@uispace/core/donut-chart'

  let { data, label, format, class: className }: {
    data: DonutDatum[]
    label?: string
    format?: Intl.NumberFormatOptions
    class?: string
  } = $props()

  const controller = createDonutChart({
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
    Reflect.set(root, Symbol.for('uispace'), { name: 'donut-chart', controller: controller, agent: {'actions':{'focus':'Lift one segment and show its share: pass its id, or null to clear.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<figure data-slot="donut-chart" data-us="" bind:this={root} class={className}>
  <div data-slot="donut-chart-ring">
    <svg viewBox="0 0 100 100" role="img" aria-label={view.summary}>
      <circle data-slot="donut-chart-track" cx="50" cy="50" r="40"></circle>
      {#each view.segments as seg (seg.id)}
        <circle data-slot="donut-chart-segment" role="presentation" cx="50" cy="50" r="40" stroke-dasharray={seg.dash} stroke-dashoffset={seg.offset} data-active={seg.active ? '' : undefined} data-dim={seg.dim ? '' : undefined} onpointerenter={() => controller.focus(seg.id)} onpointerleave={() => controller.focus(null)} style:--seg-color={seg.color}></circle>
      {/each}
    </svg>
    <div data-slot="donut-chart-center" aria-hidden="true"><b>{view.center}</b><small>{view.caption}</small></div>
  </div>
  <ul data-slot="donut-chart-legend">
    {#each view.segments as seg (seg.id)}
      <li>
        <button type="button" data-slot="donut-chart-key" data-dim={seg.dim ? '' : undefined} onpointerenter={() => controller.focus(seg.id)} onpointerleave={() => controller.focus(null)} onfocus={() => controller.focus(seg.id)} onblur={() => controller.focus(null)} style:--seg-color={seg.color}>
          <i aria-hidden="true"></i>
          <span>{seg.label}</span>
          <small>{seg.share}</small>
        </button>
      </li>
    {/each}
  </ul>
</figure>
