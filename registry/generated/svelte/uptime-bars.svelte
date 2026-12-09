<script lang="ts">
  // Generated from registry/uptime-bars/uptime-bars.spec.mjs: edit the spec, then run `pnpm generate`.
  // A status page’s uptime: a bar per day per service that rises in one after another and tells its day and state on hover or focus.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createUptimeBars, type Service, type Day } from '@uiverse/core/uptime-bars'

  let { services, label }: {
    services: Service[]
    label?: string
  } = $props()

  const controller = createUptimeBars({
    services: untrack(() => services),
    label: untrack(() => label),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setServices(services))
  $effect(() => controller.setLabel(label))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="uptime-bars" bind:this={root} data-visible={state.visible ? '' : undefined}>
  <header data-slot="uptime-bars-head" data-ok={state.ok ? '' : undefined}><span aria-hidden="true"></span><b>{state.all}</b></header>
  {#each state.services as s (s.id)}
    <div data-slot="uptime-bars-service">
      <p data-slot="uptime-bars-name">
        <b>{s.name}</b>
        <span data-state={s.state}>{s.stateText}</span>
      </p>
      <ol data-slot="uptime-bars-days" aria-label={s.name + ', ' + s.uptime}>
        {#each s.days as d (d.id)}
          <li data-slot="uptime-bars-day" tabindex="0" data-day={d.d} aria-label={d.tip} onpointerenter={() => controller.hover(d.key)} onfocus={() => controller.hover(d.key)} onpointerleave={() => controller.leave()} onblur={() => controller.leave()} style:--i={d.i}>
            {#if d.on}
              <span data-slot="uptime-bars-tip" role="tooltip">{d.tip}</span>
            {/if}
          </li>
        {/each}
      </ol>
      <p data-slot="uptime-bars-foot">
        <small>{s.span}</small>
        <small>{s.uptime}</small>
        <small>Today</small>
      </p>
    </div>
  {/each}
</section>
