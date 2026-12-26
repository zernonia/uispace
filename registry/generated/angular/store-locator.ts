// Generated from registry/store-locator/store-locator.spec.mjs: edit the spec, then run `pnpm generate`.
// Find a store: search the list, pick one in the list or on the map and both follow, and see which are open now.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createStoreLocator, type StoreLocation } from '@uispace/maps/blocks/store-locator'
import { InputGroup } from './input-group'
import { TileMap } from './tile-map'

@Component({
  selector: 'us-store-locator',
  imports: [InputGroup, TileMap],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="store-locator" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="store-locator-grid">
        <div data-slot="store-locator-side">
          <us-input-group placeholder="Search by name or street" type="search" [value]="state().query" (valueChange)="controller.search($event.value)"></us-input-group>
          <p data-slot="block-note" role="status">{{ state().count }}</p>
          <ul data-slot="store-locator-list">
            @for (s of state().rows; track s.id) {
              <li>
                <button type="button" [attr.aria-pressed]="s.on ? 'true' : 'false'" (click)="controller.select(s.id)">
                  <span>
                    <b>{{ s.name }}</b>
                    <small>{{ s.address }}</small>
                    @if (s.tags) {
                      <small>{{ s.tags }}</small>
                    }
                  </span>
                  <span data-slot="store-locator-hours" [attr.data-open]="s.open ? '' : undefined"><b>{{ s.openText }}</b><small>{{ s.hours }}</small></span>
                </button>
              </li>
            }
          </ul>
          @if (state().empty) {
            <p data-slot="store-locator-empty">No store matches. Try a street or a neighbourhood.</p>
          }
        </div>
        <us-tile-map [markers]="state().markers" [selected]="state().selected" (select)="controller.select($event.id)"></us-tile-map>
      </div>
    </section>
  `,
})
export class StoreLocator {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly stores = input.required<StoreLocation[]>()
  readonly query = input<string>()
  readonly selected = input<string>()
  readonly select = output<{ id: string }>()
  /** The class on <us-store-locator>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createStoreLocator({
    heading: undefined,
    subheading: undefined,
    stores: [] as StoreLocation[],
    query: undefined,
    selected: undefined,
    onSelect: (event) => this.select.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setStores(this.stores()))
    effect(() => this.controller.setQuery(this.query()))
    effect(() => this.controller.setSelected(this.selected()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="store-locator"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'store-locator', controller: this.controller, agent: {'actions':{'search':'Filter the stores: pass the search text.','select':'Choose a store, in the list and on the map: pass its id.'}} })
      el.addEventListener('select', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
