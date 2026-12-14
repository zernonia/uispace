// Generated from registry/ripple/ripple.spec.mjs: edit the spec, then run `pnpm generate`.
// Wrap a button: each press sends a ripple out from the point you pressed.
// Content: children of <us-ripple>
import { afterNextRender, Component, DestroyRef, ElementRef, inject, signal } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createRipple } from '@uispace/core/ripple'

@Component({
  selector: 'us-ripple',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <span data-slot="ripple">
      <ng-content>

      </ng-content>
      <span data-slot="ripple-layer" aria-hidden="true"></span>
    </span>
  `,
})
export class Ripple {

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
