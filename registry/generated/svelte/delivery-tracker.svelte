<script lang="ts">
  // Generated from registry/delivery-tracker/delivery-tracker.spec.mjs: edit the spec, then run `pnpm generate`.
  // An order on its way: play the courier’s trip on the route map while the panel shows the order’s steps, the courier and what is in the bag, and marks it delivered when they arrive.
  import { onMount, untrack } from 'svelte'
  import { createDeliveryTracker, type MapRoute, type MapMarker, type DeliveryOrder } from '@uispace/maps/blocks/delivery-tracker'
  import RouteMap from './route-map.svelte'
  import Steps from './steps.svelte'
  import DataList from './data-list.svelte'

  let { heading, subheading, route, stops, order, ondelivered, class: className }: {
    heading?: string
    subheading?: string
    route: MapRoute
    stops?: MapMarker[]
    order: DeliveryOrder
    ondelivered?: (event: { id: string }) => void
    class?: string
  } = $props()

  const controller = createDeliveryTracker({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    route: untrack(() => route),
    stops: untrack(() => stops),
    order: untrack(() => order),
    onDelivered: (event) => ondelivered?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setRoute(route))
  $effect(() => controller.setStops(stops))
  $effect(() => controller.setOrder(order))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'delivery-tracker', controller: controller, agent: {'actions':{'arrive':'Mark the order delivered.','reset':'Start the trip again from the beginning.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="delivery-tracker" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <div data-slot="delivery-tracker-grid">
    <div data-slot="delivery-tracker-map">
      <RouteMap routes={view.routes} stops={view.stops} onarrive={() => controller.arrive()} />
    </div>
    <article data-slot="block-panel" data-panel="order">
      <header data-slot="block-panel-head"><h3>{view.orderId}</h3></header>
      <div data-slot="delivery-tracker-status" role="status" data-done={view.delivered ? '' : undefined}><b>{view.status}</b><small>{view.eta}</small></div>
      <Steps items={view.steps} current={view.current} />
      <div data-slot="delivery-tracker-courier">
        <span data-slot="delivery-tracker-avatar" aria-hidden="true">
          {#if view.photo}
            <img alt="" decoding="async" src={view.photo} />
          {/if}
          {view.initials}
        </span>
        <span><b>{view.courier}</b><small>{view.vehicle}</small></span>
      </div>
      <div data-slot="delivery-tracker-where"><small>From {view.place}</small><b>{view.address}</b></div>
      <DataList items={view.items} />
      <p data-slot="delivery-tracker-total"><span>Total</span><b>{view.total}</b></p>
    </article>
  </div>
</section>
