<script lang="ts">
  // Generated from registry/pyramid-chart/pyramid-chart.spec.mjs: edit the spec, then run `pnpm generate`.
  // Two sides compared row by row on one scale, like a population pyramid: bars grow out from a centre column of labels, the row under the pointer lights with both values and the gap, and a side heading toggles it.
  import { onMount, untrack } from 'svelte'
  import { createPyramidChart, type PyramidRow } from '@uispace/core/pyramid-chart'

  let { data, left, right, format, class: className }: {
    data: PyramidRow[]
    left?: string
    right?: string
    format?: Intl.NumberFormatOptions
    class?: string
  } = $props()

  const controller = createPyramidChart({
    data: untrack(() => data),
    left: untrack(() => left),
    right: untrack(() => right),
    format: untrack(() => format),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setData(data))
  $effect(() => controller.setLeft(left))
  $effect(() => controller.setRight(right))
  $effect(() => controller.setFormat(format))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'pyramid-chart', controller: controller, agent: {'actions':{'toggle':'Hide or show one side: pass \'left\' or \'right\'. One always stays.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<figure data-slot="pyramid-chart" data-us="" bind:this={root} class={className}>
  <div data-slot="pyramid-chart-sides" role="group" aria-label="Sides">
    {#each view.sides as s (s.id)}
      <button type="button" data-slot="pyramid-chart-side" data-side={s.id} aria-pressed={s.on ? 'true' : 'false'} onclick={() => controller.toggle(s.id)} style:--c={s.color}>
        <i aria-hidden="true"></i>
        <span>{s.label}</span>
        <b>{s.total}</b>
      </button>
    {/each}
  </div>
  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
  <div data-slot="pyramid-chart-plot" tabindex="0" role="application" aria-roledescription="chart" aria-label={view.summary}>
    {#each view.rows as r (r.id)}
      <div data-slot="pyramid-chart-row" data-active={r.active ? '' : undefined} data-dim={r.dim ? '' : undefined} style:--i={r.index}>
        <div data-slot="pyramid-chart-half" data-side="left">
          <span data-slot="pyramid-chart-bar" style:--w={r.left}><b>{r.leftValue}</b></span>
        </div>
        <span data-slot="pyramid-chart-label">{r.label}</span>
        <div data-slot="pyramid-chart-half" data-side="right">
          <span data-slot="pyramid-chart-bar" style:--w={r.right}><b>{r.rightValue}</b></span>
        </div>
      </div>
    {/each}
    {#if view.tip}
      <div data-slot="pyramid-chart-tip" aria-hidden="true" style:--y={(view.tip?.y ?? 0) + '%'}>
        <small>{view.tip?.label ?? ''}</small>
        {#each (view.tip?.rows ?? []) as t (t.id)}
          <p data-slot="pyramid-chart-tip-row" style:--c={t.color}><i></i><span>{t.label}</span><b>{t.value}</b></p>
        {/each}
        <em>{view.tip?.diff ?? ''}</em>
      </div>
    {/if}
  </div>
  <div data-slot="pyramid-chart-axis" aria-hidden="true">
    <div data-side="left">
      {#each view.ticks as t (t.id)}
        <span style:--at={t.at}>{t.label}</span>
      {/each}
    </div>
    <div data-side="right">
      {#each view.ticks as t (t.id)}
        <span style:--at={t.at}>{t.label}</span>
      {/each}
    </div>
  </div>
</figure>
