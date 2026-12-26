// Generated from registry/item/item.spec.mjs: edit the spec, then run `pnpm generate`.
// A row with media, a title and description, and actions, for lists, settings and results.
// Slot "media": an element with slot="media"
// Slot "title": an element with slot="title"
// Content: children of <us-item>
// Slot "actions": an element with slot="actions"
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createItem } from '@uispace/core/item'

@Component({
  selector: 'us-item',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="item" data-us [attr.data-variant]="state().variant ?? 'outline'" [attr.class]="hostClass()">
      <div data-slot="item-media">
        <ng-content select="[slot=media]">

        </ng-content>
      </div>
      <div data-slot="item-content">
        <div data-slot="item-title">
          <ng-content select="[slot=title]">

          </ng-content>
        </div>
        <div data-slot="item-description">
          <ng-content>

          </ng-content>
        </div>
      </div>
      <div data-slot="item-actions">
        <ng-content select="[slot=actions]">

        </ng-content>
      </div>
    </div>
  `,
})
export class Item {
  readonly variant = input<'default' | 'outline' | 'muted'>()

  /** The class on <us-item>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createItem({
    variant: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setVariant(this.variant()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="item"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'item', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
