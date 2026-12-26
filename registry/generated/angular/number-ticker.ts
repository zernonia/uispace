// Generated from registry/number-ticker/number-ticker.spec.mjs: edit the spec, then run `pnpm generate`.
// A number whose digits roll to their new value on a spring, place by place.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createNumberTicker } from '@uispace/core/number-ticker'

@Component({
  selector: 'us-number-ticker',
  host: { style: 'display: contents' },
  template: `
    <span data-slot="number-ticker" role="img" data-us [attr.aria-label]="state().label" [attr.class]="hostClass()">
      @for (char of state().chars; track char.key) {
        <span data-slot="number-ticker-char" aria-hidden="true" [attr.data-digit]="char.digit" [style.--digit]="char.digit ?? 0">
          @if (char.digit !== null) {
            <span data-slot="number-ticker-reel">
              @for (n of state().reel; track n) {
                <span>{{ n }}</span>
              }
            </span>
          } @else {
            {{ char.char }}
          }
        </span>
      }
    </span>
  `,
})
export class NumberTicker {
  readonly value = input.required<number>()
  readonly format = input<Intl.NumberFormatOptions>()

  /** The class on <us-number-ticker>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createNumberTicker({
    value: undefined as unknown as number,
    format: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setValue(this.value()))
    effect(() => this.controller.setFormat(this.format()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="number-ticker"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'number-ticker', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
