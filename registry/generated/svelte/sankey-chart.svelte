<script lang="ts">
  // Generated from registry/sankey-chart/sankey-chart.spec.mjs: edit the spec, then run `pnpm generate`.
  // Where an amount comes from and where it goes, as ribbons as wide as their share. Point at a stop and light travels along everything that runs through it.
  import { onMount, untrack } from 'svelte'
  import { createSankeyChart, type SankeyStop, type SankeyFlow } from '@uispace/core/sankey-chart'

  let { stops, flows, label, format, onpick, class: className }: {
    stops: SankeyStop[]
    flows: SankeyFlow[]
    label?: string
    format?: Intl.NumberFormatOptions
    onpick?: (event: { stop: SankeyStop }) => void
    class?: string
  } = $props()

  const controller = createSankeyChart({
    stops: untrack(() => stops),
    flows: untrack(() => flows),
    label: untrack(() => label),
    format: untrack(() => format),
    onPick: (event) => onpick?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setStops(stops))
  $effect(() => controller.setFlows(flows))
  $effect(() => controller.setLabel(label))
  $effect(() => controller.setFormat(format))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'sankey-chart', controller: controller, agent: {'actions':{'highlight':'Light a stop and what runs through it: pass its id, or \'\' to clear.','pick':'Choose a stop: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<figure data-slot="sankey-chart" role="group" data-us="" bind:this={root} aria-label={view.summary} data-shown={view.shown ? '' : undefined} data-busy={view.busy ? '' : undefined} class={className} onpointerleave={() => controller.highlight('')}>
  <svg data-slot="sankey-chart-flows" viewBox="0 0 1000 460" preserveAspectRatio="none" aria-hidden="true">
    {#each view.links as l (l.id)}
      <g data-slot="sankey-chart-flow" data-lit={l.lit ? '' : undefined} data-dim={l.dim ? '' : undefined} onpointerenter={() => controller.highlight(l.id)} style:--c={l.color} style:--late={l.late}>
        <path d={l.d} stroke-width={l.w}></path>
        <path data-beam="" pathLength="100" d={l.d} stroke-width={l.w}></path>
      </g>
    {/each}
  </svg>
  {#each view.stops as s (s.id)}
    <button type="button" data-slot="sankey-chart-stop" aria-label={s.aria} data-end={s.end ? '' : undefined} data-lit={s.lit ? '' : undefined} data-dim={s.dim ? '' : undefined} onpointerenter={() => controller.highlight(s.id)} onfocus={() => controller.highlight(s.id)} onblur={() => controller.highlight('')} onclick={() => controller.pick(s.id)} style:--c={s.color} style:--x={s.x} style:--y={s.y} style:--h={s.h}>
      <i aria-hidden="true"></i>
      <span>{s.label}</span>
      <b>{s.value}</b>
    </button>
  {/each}
  {#if view.tip}
    <div data-slot="sankey-chart-tip" aria-hidden="true" style:--x={view.tip?.x} style:--y={view.tip?.y} style:--c={view.tip?.color}>
      <small>{view.tip?.title}</small>
      <b>{view.tip?.value}</b>
      <small>{view.tip?.share}</small>
    </div>
  {/if}
</figure>
