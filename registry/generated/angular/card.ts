// Generated from registry/card/card.spec.mjs: edit the spec, then run `pnpm generate`.
// A surface with a header (title, description, action), content and a footer.
// Slot "title": an element with slot="title"
// Slot "description": an element with slot="description"
// Slot "action": an element with slot="action"
// Content: children of <us-card>
// Slot "footer": an element with slot="footer"
import { afterNextRender, Component, DestroyRef, ElementRef, inject, input, signal } from '@angular/core'
import { createCard } from '@uispace/core/card'

@Component({
  selector: 'us-card',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="card" data-us [attr.class]="hostClass()">
      <div data-slot="card-header">
        <div data-slot="card-title">
          <ng-content select="[slot=title]">

          </ng-content>
        </div>
        <div data-slot="card-description">
          <ng-content select="[slot=description]">

          </ng-content>
        </div>
        <div data-slot="card-action">
          <ng-content select="[slot=action]">

          </ng-content>
        </div>
      </div>
      <div data-slot="card-content">
        <ng-content>

        </ng-content>
      </div>
      <div data-slot="card-footer">
        <ng-content select="[slot=footer]">

        </ng-content>
      </div>
    </div>
  `,
})
export class Card {

  /** The class on <us-card>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createCard({
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement

    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="card"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'card', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
