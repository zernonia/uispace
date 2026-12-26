// Generated from registry/split-flap/split-flap.spec.mjs: edit the spec, then run `pnpm generate`.
// An old station departures board: every letter falls through the ones before it until it finds its own.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createSplitFlap } from '@uispace/core/split-flap'

@Component({
  selector: 'us-split-flap',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="split-flap" role="group" data-us [attr.aria-label]="state().label" [attr.class]="hostClass()" [style.--cols]="state().columns">
      <p data-slot="sr-only" aria-live="polite">{{ state().text }}</p>
      @for (r of state().rows; track r.id) {
        <div data-slot="split-flap-row" aria-hidden="true">
          @for (c of r.cells; track c.id) {
            <span data-slot="split-flap-cell" [attr.data-cell]="c.id">
              <i data-half="top"></i>
              <i data-half="bottom"></i>
              <i data-half="top" data-leaf="fall"></i>
              <i data-half="bottom" data-leaf="land"></i>
            </span>
          }
        </div>
      }
    </div>
  `,
})
export class SplitFlap {
  readonly lines = input.required<string[]>()
  readonly columns = input<number>()
  readonly speed = input<number>()
  readonly label = input<string>()
  readonly settle = output<object>()
  /** The class on <us-split-flap>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createSplitFlap({
    lines: [] as string[],
    columns: undefined,
    speed: undefined,
    label: undefined,
    onSettle: (event) => this.settle.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setLines(this.lines()))
    effect(() => this.controller.setColumns(this.columns()))
    effect(() => this.controller.setSpeed(this.speed()))
    effect(() => this.controller.setLabel(this.label()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="split-flap"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'split-flap', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
