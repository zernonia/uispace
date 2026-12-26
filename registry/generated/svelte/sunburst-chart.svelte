<script lang="ts">
  // Generated from registry/sunburst-chart/sunburst-chart.spec.mjs: edit the spec, then run `pnpm generate`.
  // A hierarchy as rings that sweep open: pointing at a segment lights its path to the centre and shows its share, and a segment with children opens to fill the circle while the rest morph away.
  import { onMount, untrack } from 'svelte'
  import { createSunburstChart, type SunburstNode } from '@uispace/core/sunburst-chart'

  let { data, label, format, class: className }: {
    data: SunburstNode[]
    label?: string
    format?: Intl.NumberFormatOptions
    class?: string
  } = $props()

  const controller = createSunburstChart({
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
    Reflect.set(root, Symbol.for('uispace'), { name: 'sunburst-chart', controller: controller, agent: {'actions':{'highlight':'Light a segment’s path: pass its id, or \'\' to clear.','open':'Open a segment that has children: pass its id.','back':'Go one level back out.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<figure data-slot="sunburst-chart" data-us="" bind:this={root} data-focused={view.focused ? '' : undefined} class={className}>
  <div data-slot="sunburst-chart-plot" role="group" aria-label={view.summary}>
    <svg data-slot="sunburst-chart-svg" viewBox="0 0 200 200" aria-hidden="true" onpointerleave={() => controller.highlight('')}>
      {#each view.segments as g (g.id)}
        <path data-slot="sunburst-chart-segment" aria-hidden="true" d={g.d} data-depth={g.depth} data-open={g.open ? '' : undefined} data-lit={g.lit ? '' : undefined} data-dim={g.dim ? '' : undefined} onpointerenter={() => controller.highlight(g.id)} onclick={() => controller.open(g.id)} style:--c={g.color}></path>
      {/each}
    </svg>
    <button type="button" data-slot="sunburst-chart-center" disabled={!view.focused} onclick={() => controller.back()}>
      {#if view.focused}
        <span data-slot="sr-only">Back out of {view.crumbs}: </span>
      {/if}
      <small>{view.center.label}</small>
      <b>{view.center.value}</b>
      {#if view.center.share}
        <span>{view.center.share}</span>
      {/if}
    </button>
  </div>
  <div data-slot="sunburst-chart-side">
    <p data-slot="sunburst-chart-crumbs" aria-live="polite">{view.crumbs}</p>
    <ul data-slot="sunburst-chart-legend">
      {#each view.legend as l (l.id)}
        <li>
          <button type="button" data-slot="sunburst-chart-entry" data-lit={l.lit ? '' : undefined} aria-disabled={l.open ? undefined : 'true'} onpointerenter={() => controller.highlight(l.id)} onpointerleave={() => controller.highlight('')} onfocus={() => controller.highlight(l.id)} onblur={() => controller.highlight('')} onclick={() => controller.open(l.id)} style:--c={l.color}>
            <i aria-hidden="true"></i>
            <span>{l.label}</span>
            <b>{l.share}</b>
          </button>
        </li>
      {/each}
    </ul>
  </div>
</figure>
