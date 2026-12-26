<script lang="ts">
  // Generated from registry/waterfall-chart/waterfall-chart.spec.mjs: edit the spec, then run `pnpm generate`.
  // How a starting figure becomes the final one: each change floats from the running total, rising or falling in turn, connectors carry the level across, and totals stand on the baseline.
  import { onMount, untrack } from 'svelte'
  import { createWaterfallChart, type WaterfallStep } from '@uispace/core/waterfall-chart'

  let { data, format, class: className }: {
    data: WaterfallStep[]
    format?: Intl.NumberFormatOptions
    class?: string
  } = $props()

  const controller = createWaterfallChart({
    data: untrack(() => data),
    format: untrack(() => format),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setData(data))
  $effect(() => controller.setFormat(format))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'waterfall-chart', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<figure data-slot="waterfall-chart" data-us="" bind:this={root} class={className}>
  <div data-slot="waterfall-chart-key" aria-hidden="true">
    <span data-kind="up">{'Increase'}</span>
    <span data-kind="down">{'Decrease'}</span>
    <span data-kind="total">{'Total'}</span>
  </div>
  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
  <div data-slot="waterfall-chart-plot" tabindex="0" role="application" aria-roledescription="chart" aria-label={view.summary} data-shown={view.shown ? '' : undefined} style:--zero={view.zero}>
    {#each view.ticks as tick (tick.id)}
      <span data-slot="waterfall-chart-tick" aria-hidden="true" style:--y={tick.y + '%'}>{tick.label}</span>
    {/each}
    <div data-slot="waterfall-chart-steps" aria-hidden="true">
      {#each view.steps as s (s.id)}
        <div data-slot="waterfall-chart-step" data-kind={s.kind} data-active={s.active ? '' : undefined} data-dim={s.dim ? '' : undefined} style:--i={s.index}>
          <span data-slot="waterfall-chart-bar" style:--top={s.top} style:--h={s.h}><b>{s.value}</b></span>
          {#if s.link}
            <i data-slot="waterfall-chart-link" style:--y={s.link}></i>
          {/if}
          <span data-slot="waterfall-chart-label">{s.label}</span>
        </div>
      {/each}
    </div>
    {#if view.tip}
      <div data-slot="waterfall-chart-tip" aria-hidden="true" data-side={view.tip?.side ?? 'right'} data-kind={view.tip?.kind ?? ''} style:--x={(view.tip?.x ?? 0) + '%'}>
        <small>{view.tip?.label ?? ''}</small>
        <b>{view.tip?.change ?? ''}</b>
        <span>{'Running total ' + (view.tip?.total ?? '')}</span>
      </div>
    {/if}
  </div>
</figure>
