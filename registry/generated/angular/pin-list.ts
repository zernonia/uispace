// Generated from registry/pin-list/pin-list.spec.mjs: edit the spec, then run `pnpm generate`.
// Pin an item and it flies up into the pinned group (unpin sends it back), with the rest making room.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createPinList, type PinItem } from '@uispace/core/pin-list'

@Component({
  selector: 'us-pin-list',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="pin-list" data-us [attr.class]="hostClass()">
      @if (state().pinned.length) {
        <p data-slot="pin-list-heading">Pinned</p>
      }
      <ul data-slot="pin-list-group" data-group="pinned">
        @for (item of state().pinned; track item.id) {
          <li data-slot="pin-list-item" data-pinned [attr.data-id]="item.id">
            <div data-slot="pin-list-text"><b>{{ item.title }}</b><small>{{ item.meta ?? '' }}</small></div>
            <button type="button" data-slot="pin-list-pin" aria-pressed="true" [attr.aria-label]="'Unpin ' + item.title" (click)="controller.toggle(item.id)"></button>
          </li>
        }
      </ul>
      <p data-slot="pin-list-heading">All</p>
      <ul data-slot="pin-list-group" data-group="rest">
        @for (item of state().rest; track item.id) {
          <li data-slot="pin-list-item" [attr.data-id]="item.id">
            <div data-slot="pin-list-text"><b>{{ item.title }}</b><small>{{ item.meta ?? '' }}</small></div>
            <button type="button" data-slot="pin-list-pin" aria-pressed="false" [attr.aria-label]="'Pin ' + item.title" (click)="controller.toggle(item.id)"></button>
          </li>
        }
      </ul>
    </div>
  `,
})
export class PinList {
  readonly items = input.required<PinItem[]>()
  readonly pinChange = output<{ item: PinItem; pinned: boolean }>()
  /** The class on <us-pin-list>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createPinList({
    items: [] as PinItem[],
    onPinChange: (event) => this.pinChange.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setItems(this.items()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="pin-list"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'pin-list', controller: this.controller, agent: {'actions':{'toggle':'Pin or unpin an item: pass its id.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
