// Generated from registry/delivery-tracker/delivery-tracker.spec.mjs: edit the spec, then run `pnpm generate`.
// An order on its way: play the courier’s trip on the route map while the panel shows the order’s steps, the courier and what is in the bag, and marks it delivered when they arrive.
import { createEffect, createSignal, onSettled, Show } from 'solid-js'
import { createDeliveryTracker, type MapRoute, type MapMarker, type DeliveryOrder } from '@uispace/maps/blocks/delivery-tracker'
import { RouteMap } from './route-map'
import { Steps } from './steps'
import { DataList } from './data-list'

export interface DeliveryTrackerProps {
  heading?: string
  subheading?: string
  route: MapRoute
  stops?: MapMarker[]
  order: DeliveryOrder
  onDelivered?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function DeliveryTracker(props: DeliveryTrackerProps) {
  const controller = createDeliveryTracker({
    heading: props.heading,
    subheading: props.subheading,
    route: props.route,
    stops: props.stops,
    order: props.order,
    onDelivered: (event) => props.onDelivered?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.route, (value) => controller.setRoute(value))
  createEffect(() => props.stops, (value) => controller.setStops(value))
  createEffect(() => props.order, (value) => controller.setOrder(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'delivery-tracker', controller: controller, agent: {'actions':{'arrive':'Mark the order delivered.','reset':'Start the trip again from the beginning.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="delivery-tracker" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <div data-slot="delivery-tracker-grid">
        <div data-slot="delivery-tracker-map">
          <RouteMap routes={state().routes} stops={state().stops} onArrive={() => controller.arrive()} />
        </div>
        <article data-slot="block-panel" data-panel="order">
          <header data-slot="block-panel-head"><h3>{state().orderId}</h3></header>
          <div data-slot="delivery-tracker-status" role="status" data-done={state().delivered ? '' : undefined}><b>{state().status}</b><small>{state().eta}</small></div>
          <Steps items={state().steps} current={state().current} />
          <div data-slot="delivery-tracker-courier">
            <span data-slot="delivery-tracker-avatar" aria-hidden="true">
              <Show when={state().photo}>
                <img alt="" decoding="async" src={state().photo} />
              </Show>
              {state().initials}
            </span>
            <span><b>{state().courier}</b><small>{state().vehicle}</small></span>
          </div>
          <div data-slot="delivery-tracker-where">
            <small>{'From '}{state().place}</small>
            <b>{state().address}</b>
          </div>
          <DataList items={state().items} />
          <p data-slot="delivery-tracker-total"><span>Total</span><b>{state().total}</b></p>
        </article>
      </div>
    </section>
  )
}
