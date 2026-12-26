// Generated from registry/ripple/ripple.spec.mjs: edit the spec, then run `pnpm generate`.
// Wrap a button: each press sends a ripple out from the point you pressed.
// Content: children of <us-ripple>
import { afterNextRender, Component, DestroyRef, ElementRef, inject, input, signal } from '@angular/core'
import { createRipple } from '@uispace/core/ripple'

@Component({
  selector: 'us-ripple',
  host: { style: 'display: contents' },
  template: `
    <span data-slot="ripple" data-us [attr.class]="hostClass()">
      <ng-content>

      </ng-content>
      <span data-slot="ripple-layer" aria-hidden="true"></span>
    </span>
  `,
})
export class Ripple {

  /** The class on <us-ripple>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createRipple({
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement

    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="ripple"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'ripple', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
