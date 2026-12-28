// Generated from registry/flip-counter/flip-counter.spec.mjs: edit the spec, then run `pnpm generate`.
// A number on split-flap cards. Change it and every digit falls through the ones in between, several cards in the air at once. Or give it a date, and it counts down the days.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createFlipCounter, type FlipUnits } from '@uispace/core/flip-counter'

@Component({
  selector: 'us-flip-counter',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="flip-counter" data-us [attr.role]="state().timer ? 'timer' : undefined" [attr.data-timer]="state().timer ? '' : undefined" [attr.class]="hostClass()">
      <span data-slot="sr-only">{{ state().said }}</span>
      @if (state().leading) {
        <span data-slot="flip-counter-affix" aria-hidden="true">{{ state().leading }}</span>
      }
      @for (g of state().groups; track g.key) {
        <span data-slot="flip-counter-group" aria-hidden="true">
          <span data-slot="flip-counter-cells">
            @for (c of g.cells; track c.key) {
              <span data-slot="flip-counter-place" [attr.data-idle]="c.idle ? '' : undefined" [attr.data-digit]="c.digit ? '' : undefined">
                @if (c.digit) {
                  <span data-slot="flip-counter-cell" [attr.data-cell]="c.id">
                    <span data-slot="flip-counter-top" [attr.data-char]="c.first"></span>
                    <span data-slot="flip-counter-bottom" [attr.data-char]="c.first"></span>
                    <span data-slot="flip-counter-leaf">
                      <span data-slot="flip-counter-front"></span>
                      <span data-slot="flip-counter-back"></span>
                    </span>
                    <span data-slot="flip-counter-leaf">
                      <span data-slot="flip-counter-front"></span>
                      <span data-slot="flip-counter-back"></span>
                    </span>
                    <span data-slot="flip-counter-leaf">
                      <span data-slot="flip-counter-front"></span>
                      <span data-slot="flip-counter-back"></span>
                    </span>
                  </span>
                }
                @if (!c.digit) {
                  <span data-slot="flip-counter-sign">{{ c.char }}</span>
                }
              </span>
            }
          </span>
          @if (g.label) {
            <small data-slot="flip-counter-label">{{ g.label }}</small>
          }
        </span>
      }
      @if (state().trailing) {
        <span data-slot="flip-counter-affix" aria-hidden="true">{{ state().trailing }}</span>
      }
    </div>
  `,
})
export class FlipCounter {
  readonly value = input<number>()
  readonly from = input<number>()
  readonly to = input<number>()
  readonly since = input<number>()
  readonly offset = input<number>()
  readonly digits = input<number>()
  readonly decimals = input<number>()
  readonly leading = input<string>()
  readonly trailing = input<string>()
  readonly separator = input<string>()
  readonly duration = input<number>()
  readonly units = input<FlipUnits>()
  readonly label = input<string>()
  readonly done = output<{ value: number }>()
  /** The class on <us-flip-counter>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createFlipCounter({
    value: undefined,
    from: undefined,
    to: undefined,
    since: undefined,
    offset: undefined,
    digits: undefined,
    decimals: undefined,
    leading: undefined,
    trailing: undefined,
    separator: undefined,
    duration: undefined,
    units: undefined,
    label: undefined,
    onDone: (event) => this.done.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setValue(this.value()))
    effect(() => this.controller.setFrom(this.from()))
    effect(() => this.controller.setTo(this.to()))
    effect(() => this.controller.setSince(this.since()))
    effect(() => this.controller.setOffset(this.offset()))
    effect(() => this.controller.setDigits(this.digits()))
    effect(() => this.controller.setDecimals(this.decimals()))
    effect(() => this.controller.setLeading(this.leading()))
    effect(() => this.controller.setTrailing(this.trailing()))
    effect(() => this.controller.setSeparator(this.separator()))
    effect(() => this.controller.setDuration(this.duration()))
    effect(() => this.controller.setUnits(this.units()))
    effect(() => this.controller.setLabel(this.label()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="flip-counter"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'flip-counter', controller: this.controller, agent: {'actions':[]} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
