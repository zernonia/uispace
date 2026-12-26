// Generated from registry/empty/empty.spec.mjs: edit the spec, then run `pnpm generate`.
// The state shown when there is nothing yet: an icon, a title, a line and actions.
// Slot "icon": an element with slot="icon"
// Slot "title": an element with slot="title"
// Content: children of <us-empty>
// Slot "actions": an element with slot="actions"
import { afterNextRender, Component, DestroyRef, ElementRef, inject, input, signal } from '@angular/core'
import { createEmpty } from '@uispace/core/empty'

@Component({
  selector: 'us-empty',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="empty" data-us [attr.class]="hostClass()">
      <div data-slot="empty-media" aria-hidden="true">
        <ng-content select="[slot=icon]">

        </ng-content>
      </div>
      <div data-slot="empty-title">
        <ng-content select="[slot=title]">

        </ng-content>
      </div>
      <div data-slot="empty-description">
        <ng-content>

        </ng-content>
      </div>
      <div data-slot="empty-actions">
        <ng-content select="[slot=actions]">

        </ng-content>
      </div>
    </div>
  `,
})
export class Empty {

  /** The class on <us-empty>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createEmpty({
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement

    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="empty"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'empty', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
