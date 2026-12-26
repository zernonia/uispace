<script lang="ts">
  // Generated from registry/dashboard-uptime/dashboard-uptime.spec.mjs: edit the spec, then run `pnpm generate`.
  // Uptime at a glance: the overall status and figures, bars per service and a response-time chart.
  import { onMount, untrack } from 'svelte'
  import { createDashboardUptime, type Service, type ChartDatum, type StatusKind } from '@uispace/core/blocks/dashboard-uptime'
  import Status from './status.svelte'
  import UptimeBars from './uptime-bars.svelte'
  import LineChart from './line-chart.svelte'

  let { heading, subheading, services, latency, status, label, class: className }: {
    heading?: string
    subheading?: string
    services: Service[]
    latency: ChartDatum[]
    status?: StatusKind
    label?: string
    class?: string
  } = $props()

  const controller = createDashboardUptime({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    services: untrack(() => services),
    latency: untrack(() => latency),
    status: untrack(() => status),
    label: untrack(() => label),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setServices(services))
  $effect(() => controller.setLatency(latency))
  $effect(() => controller.setStatus(status))
  $effect(() => controller.setLabel(label))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'dashboard-uptime', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="dashboard-uptime" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <div data-slot="dashboard-uptime-top">
    <Status status={view.status} label={view.label} />
    <dl data-slot="block-figures">
      {#each view.figures as f (f.id)}
        <div><dt>{f.label}</dt><dd>{f.value}</dd></div>
      {/each}
    </dl>
  </div>
  <div data-slot="dashboard-uptime-grid">
    <UptimeBars services={view.services} />
    <article data-slot="block-panel" data-panel="latency">
      <header data-slot="block-panel-head"><h3>Response time (ms)</h3></header>
      <LineChart data={view.latency} />
    </article>
  </div>
</section>
