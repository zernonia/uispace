// Generated from registry/alert/alert.spec.mjs: edit the spec, then run `pnpm generate`.
// A callout with an optional icon, a title and a description, in five tones.
// Slot "icon": an element with slot="icon"
// Slot "title": an element with slot="title"
// Content: children of <us-alert>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createAlert, type AlertVariant } from '@uispace/core/alert'

@Component({
  selector: 'us-alert',
  host: { style: 'display: contents' },
  template: `
    <div role="alert" data-slot="alert" data-us [attr.data-variant]="state().variant ?? 'default'" [attr.class]="hostClass()">
      <span data-slot="alert-icon" aria-hidden="true">
        <ng-content select="[slot=icon]">

        </ng-content>
      </span>
      <div data-slot="alert-title">
        <ng-content select="[slot=title]">

        </ng-content>
      </div>
      <div data-slot="alert-description">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class Alert {
  readonly variant = input<AlertVariant>()

  /** The class on <us-alert>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createAlert({
    variant: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setVariant(this.variant()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="alert"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'alert', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
