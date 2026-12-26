<script lang="ts">
  // Generated from registry/uptime-bars/uptime-bars.spec.mjs: edit the spec, then run `pnpm generate`.
  // A status page’s uptime: a bar per day per service that rises in one after another and tells its day and state on hover or focus.
  import { onMount, untrack } from 'svelte'
  import { createUptimeBars, type Service } from '@uispace/core/uptime-bars'

  let { services, label, class: className }: {
    services: Service[]
    label?: string
    class?: string
  } = $props()

  const controller = createUptimeBars({
    services: untrack(() => services),
    label: untrack(() => label),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setServices(services))
  $effect(() => controller.setLabel(label))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'uptime-bars', controller: controller, agent: {'actions':[]} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="uptime-bars" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} data-warm={view.warm ? '' : undefined} class={className}>
  <header data-slot="uptime-bars-head" data-ok={view.ok ? '' : undefined}><span aria-hidden="true"></span><b>{view.all}</b></header>
  {#each view.services as s (s.id)}
    <div data-slot="uptime-bars-service">
      <p data-slot="uptime-bars-name">
        <b>{s.name}</b>
        <span data-state={s.state}>{s.stateText}</span>
      </p>
      <ol data-slot="uptime-bars-days" aria-label={s.name + ', ' + s.uptime}>
        {#each s.days as d (d.id)}
          <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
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
