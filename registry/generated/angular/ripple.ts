// Generated from registry/ripple/ripple.spec.mjs: edit the spec, then run `pnpm generate`.
// Wrap a button: each press sends a ripple out from the point you pressed.
// Content: children of <uv-ripple>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createRipple } from '@uiverse/core/ripple'

@Component({
  selector: 'uv-ripple',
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

    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="ripple"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
