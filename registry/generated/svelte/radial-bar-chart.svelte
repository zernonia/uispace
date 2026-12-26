<script lang="ts">
  // Generated from registry/radial-bar-chart/radial-bar-chart.spec.mjs: edit the spec, then run `pnpm generate`.
  // Each value an arc on its own ring: the arcs sweep round as the chart appears and ease to new values; pointing at an entry lifts its ring and shows it in the middle.
  import { onMount, untrack } from 'svelte'
  import { createRadialBarChart, type RadialDatum } from '@uispace/core/radial-bar-chart'

  let { data, max, label, format, class: className }: {
    data: RadialDatum[]
    max?: number
    label?: string
    format?: Intl.NumberFormatOptions
    class?: string
  } = $props()

  const controller = createRadialBarChart({
    data: untrack(() => data),
    max: untrack(() => max),
    label: untrack(() => label),
    format: untrack(() => format),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setData(data))
  $effect(() => controller.setMax(max))
  $effect(() => controller.setLabel(label))
  $effect(() => controller.setFormat(format))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'radial-bar-chart', controller: controller, agent: {'actions':{'highlight':'Lift one ring and show its value: pass its label, or null to clear.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<figure data-slot="radial-bar-chart" data-us="" bind:this={root} class={className}>
  <div data-slot="radial-bar-chart-plot" role="img" aria-label={view.summary}>
    <svg data-slot="radial-bar-chart-svg" viewBox="0 0 200 200" aria-hidden="true">
      {#each view.rings as r (r.id)}
        <g data-slot="radial-bar-chart-ring" data-active={r.active ? '' : undefined} data-dim={r.dim ? '' : undefined} style:--c={r.color}>
          <circle data-slot="radial-bar-chart-track" cx="100" cy="100" r={r.r} stroke-width={r.width} stroke-dasharray={r.track}></circle>
          <circle data-slot="radial-bar-chart-arc" cx="100" cy="100" r={r.r} stroke-width={r.width} stroke-dasharray={r.dash}></circle>
        </g>
      {/each}
    </svg>
    <div data-slot="radial-bar-chart-center" aria-hidden="true"><b>{view.center}</b><small>{view.caption}</small></div>
  </div>
  <ul data-slot="radial-bar-chart-legend">
    {#each view.rings as r (r.id)}
      <li>
        <button type="button" data-slot="radial-bar-chart-entry" data-active={r.active ? '' : undefined} onpointerenter={() => controller.highlight(r.id)} onpointerleave={() => controller.highlight(null)} onfocus={() => controller.highlight(r.id)} onblur={() => controller.highlight(null)} style:--c={r.color}>
          <i aria-hidden="true"></i>
          <span>{r.label}</span>
          <b>{r.value}</b>
          <small>{r.share}</small>
        </button>
      </li>
    {/each}
  </ul>
</figure>
