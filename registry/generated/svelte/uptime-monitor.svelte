<script lang="ts">
  // Generated from registry/uptime-monitor/uptime-monitor.spec.mjs: edit the spec, then run `pnpm generate`.
  // A status map of edge locations, each pin coloured by its health, beside a list of every location with its latency and uptime; choosing one on the map or in the list opens it in both, with its last 90 days.
  import { onMount, untrack } from 'svelte'
  import { createUptimeMonitor, type EdgeRegion } from '@uispace/maps/blocks/uptime-monitor'
  import Status from './status.svelte'
  import TileMap from './tile-map.svelte'
  import UptimeBars from './uptime-bars.svelte'

  let { heading, subheading, regions, selected, onselect, class: className }: {
    heading?: string
    subheading?: string
    regions: EdgeRegion[]
    selected?: string
    onselect?: (event: { id: string }) => void
    class?: string
  } = $props()

  const controller = createUptimeMonitor({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    regions: untrack(() => regions),
    selected: untrack(() => selected),
    onSelect: (event) => onselect?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setRegions(regions))
  $effect(() => controller.setSelected(selected))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'uptime-monitor', controller: controller, agent: {'actions':{'select':'Choose a location, in the list and on the map: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="uptime-monitor" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <div data-slot="uptime-monitor-bar">
    <Status status={view.overallStatus} label={view.overall} />
    <small>{view.summary}</small>
  </div>
  <div data-slot="uptime-monitor-grid">
    <article data-slot="block-panel" data-panel="map">
      <header data-slot="block-panel-head"><h3>Edge network</h3></header>
      <TileMap markers={view.markers} selected={view.selected} zoom={0.85} center={[30, 18]} onselect={($event) => controller.fromMap($event.id)} />
    </article>
    <article data-slot="block-panel" data-panel="list">
      <header data-slot="block-panel-head"><h3>Locations</h3></header>
      <ul data-slot="uptime-monitor-list">
        {#each view.rows as r (r.id)}
          <li>
            <button type="button" aria-pressed={r.on ? 'true' : 'false'} data-status={r.status} onclick={() => controller.select(r.id)}>
              <i aria-hidden="true"></i>
              <span><b>{r.label}</b><small>{r.word}</small></span>
              <span data-slot="uptime-monitor-nums"><b>{r.latency}</b><small>{r.uptime}</small></span>
            </button>
          </li>
        {/each}
      </ul>
    </article>
  </div>
  <article data-slot="block-panel" data-panel="history">
    <header data-slot="block-panel-head"><h3>History</h3></header>
    <p data-slot="block-note">{view.historyTitle}</p>
    <UptimeBars services={view.services} />
  </article>
</section>
