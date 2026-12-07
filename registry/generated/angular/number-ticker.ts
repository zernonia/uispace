// Generated from registry/number-ticker/number-ticker.spec.mjs: edit the spec, then run `pnpm generate`.
// A number whose digits roll to their new value on a spring, place by place.

import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createNumberTicker } from '@uiverse/core/number-ticker'

@Component({
  selector: 'uv-number-ticker',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <span data-slot="number-ticker" role="img" [attr.aria-label]="state().label">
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
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="number-ticker"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
