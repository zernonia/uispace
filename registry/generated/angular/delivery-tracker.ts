// Generated from registry/delivery-tracker/delivery-tracker.spec.mjs: edit the spec, then run `pnpm generate`.
// An order on its way: play the courier’s trip on the route map while the panel shows the order’s steps, the courier and what is in the bag, and marks it delivered when they arrive.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createDeliveryTracker, type MapRoute, type MapMarker, type DeliveryOrder } from '@uispace/maps/blocks/delivery-tracker'
import { RouteMap } from './route-map'
import { Steps } from './steps'
import { DataList } from './data-list'

@Component({
  selector: 'us-delivery-tracker',
  imports: [RouteMap, Steps, DataList],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="delivery-tracker" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="delivery-tracker-grid">
        <div data-slot="delivery-tracker-map">
          <us-route-map [routes]="state().routes" [stops]="state().stops" (arrive)="controller.arrive()"></us-route-map>
        </div>
        <article data-slot="block-panel" data-panel="order">
          <header data-slot="block-panel-head"><h3>{{ state().orderId }}</h3></header>
          <div data-slot="delivery-tracker-status" role="status" [attr.data-done]="state().delivered ? '' : undefined"><b>{{ state().status }}</b><small>{{ state().eta }}</small></div>
          <us-steps [items]="state().steps" [current]="state().current"></us-steps>
          <div data-slot="delivery-tracker-courier">
            <span data-slot="delivery-tracker-avatar" aria-hidden="true">
              @if (state().photo) {
                <img alt decoding="async" [attr.src]="state().photo" />
              }
              {{ state().initials }}
            </span>
            <span>
              <b>{{ state().courier }}</b>
              <small>{{ state().vehicle }}</small>
            </span>
          </div>
          <div data-slot="delivery-tracker-where">
            <small>From {{ state().place }}</small>
            <b>{{ state().address }}</b>
          </div>
          <us-data-list [items]="state().items"></us-data-list>
          <p data-slot="delivery-tracker-total"><span>Total</span><b>{{ state().total }}</b></p>
        </article>
      </div>
    </section>
  `,
})
export class DeliveryTracker {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly route = input.required<MapRoute>()
  readonly stops = input<MapMarker[]>()
  readonly order = input.required<DeliveryOrder>()
  readonly delivered = output<{ id: string }>()
  /** The class on <us-delivery-tracker>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createDeliveryTracker({
    heading: undefined,
    subheading: undefined,
    route: undefined as unknown as MapRoute,
    stops: undefined,
    order: undefined as unknown as DeliveryOrder,
    onDelivered: (event) => this.delivered.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setRoute(this.route()))
    effect(() => this.controller.setStops(this.stops()))
    effect(() => this.controller.setOrder(this.order()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="delivery-tracker"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'delivery-tracker', controller: this.controller, agent: {'actions':{'arrive':'Mark the order delivered.','reset':'Start the trip again from the beginning.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
