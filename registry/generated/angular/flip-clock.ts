// Generated from registry/flip-clock/flip-clock.spec.mjs: edit the spec, then run `pnpm generate`.
// Split-flap digits for the time (or a countdown); each digit flips down when it changes.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createFlipClock } from '@uispace/core/flip-clock'

@Component({
  selector: 'us-flip-clock',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="flip-clock" role="timer" [attr.aria-label]="state().label">
      @for (group of state().groups; track group.key) {
        <span data-slot="flip-clock-group" aria-hidden="true">
          @for (d of group.digits; track d.key) {
            <span data-slot="flip-clock-digit">
              <span data-slot="flip-clock-top">{{ d.digit }}</span>
              <span data-slot="flip-clock-bottom">{{ d.previous }}</span>
              <span data-slot="flip-clock-flap-top">{{ d.previous }}</span>
              <span data-slot="flip-clock-flap-bottom">{{ d.digit }}</span>
            </span>
          }
        </span>
      }
    </div>
  `,
})
export class FlipClock {
  readonly to = input<number>()

  protected readonly controller = createFlipClock({
    to: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setTo(this.to()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="flip-clock"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'flip-clock', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
