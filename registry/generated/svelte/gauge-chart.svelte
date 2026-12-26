<script lang="ts">
  // Generated from registry/gauge-chart/gauge-chart.spec.mjs: edit the spec, then run `pnpm generate`.
  // A half dial with coloured zones: the needle springs to the value, overshooting a touch like a real one, and the number counts to match.
  import { onMount, untrack } from 'svelte'
  import { createGaugeChart, type GaugeZone } from '@uispace/core/gauge-chart'

  let { value, min, max, label, zones, format, class: className }: {
    value: number
    min?: number
    max?: number
    label?: string
    zones?: GaugeZone[]
    format?: Intl.NumberFormatOptions
    class?: string
  } = $props()

  const controller = createGaugeChart({
    value: untrack(() => value),
    min: untrack(() => min),
    max: untrack(() => max),
    label: untrack(() => label),
    zones: untrack(() => zones),
    format: untrack(() => format),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setValue(value))
  $effect(() => controller.setMin(min))
  $effect(() => controller.setMax(max))
  $effect(() => controller.setLabel(label))
  $effect(() => controller.setZones(zones))
  $effect(() => controller.setFormat(format))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'gauge-chart', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<figure data-slot="gauge-chart" role="meter" data-us="" bind:this={root} aria-label={view.label || 'Gauge'} aria-valuenow={view.valueNow} aria-valuemin={view.valueMin} aria-valuemax={view.valueMax} aria-valuetext={view.valueText} data-tone={view.tone} class={className}>
  <svg data-slot="gauge-chart-svg" viewBox="0 0 200 112" aria-hidden="true">
    <path data-slot="gauge-chart-track" d="M20,100 A80,80 0 0 1 180,100"></path>
    {#each view.arcs as z (z.id)}
      <path data-slot="gauge-chart-zone" d="M6,100 A94,94 0 0 1 194,100" pathLength="100" data-tone={z.tone} stroke-dasharray={z.dash} stroke-dashoffset={z.offset}></path>
    {/each}
    <path data-slot="gauge-chart-fill" d="M20,100 A80,80 0 0 1 180,100" pathLength="100" stroke-dasharray={view.fill}></path>
    <g data-slot="gauge-chart-needle" style:--a={view.angle}>
      <line x1="100" y1="100" x2="100" y2="34"></line>
      <circle cx="100" cy="100" r="7"></circle>
    </g>
  </svg>
  <div data-slot="gauge-chart-readout" aria-hidden="true">
    <b>{view.text}</b>
    {#if view.label}
      <small>{view.label}</small>
    {/if}
  </div>
  <div data-slot="gauge-chart-range" aria-hidden="true"><span>{view.min}</span><span>{view.max}</span></div>
</figure>
