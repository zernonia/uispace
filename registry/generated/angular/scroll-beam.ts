// Generated from registry/scroll-beam/scroll-beam.spec.mjs: edit the spec, then run `pnpm generate`.
// A line of light that draws itself down the page as you read, lighting each stop as it passes.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createScrollBeam, type BeamStop } from '@uispace/core/scroll-beam'

@Component({
  selector: 'us-scroll-beam',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="scroll-beam" data-us [attr.class]="hostClass()">
      <svg data-slot="scroll-beam-line" aria-hidden="true" width="40" [attr.height]="state().height">
        <path data-slot="scroll-beam-track" [attr.d]="state().d"></path>
        <path data-slot="scroll-beam-light" [attr.d]="state().d"></path>
        <g data-slot="scroll-beam-head"><circle r="9"></circle><circle r="4"></circle></g>
      </svg>
      <ol data-slot="scroll-beam-stops" [attr.aria-label]="state().label">
        @for (x of state().stops; track x.id) {
          <li data-slot="scroll-beam-stop" [attr.data-on]="x.on ? '' : undefined">
            <span data-slot="scroll-beam-dot" aria-hidden="true"></span>
            <div>
              @if (x.label) {
                <small>{{ x.label }}</small>
              }
              <h3>{{ x.title }}</h3>
              @if (x.text) {
                <p>{{ x.text }}</p>
              }
              @if (x.image) {
                <img alt decoding="async" [attr.src]="x.image" />
              }
            </div>
          </li>
        }
      </ol>
    </div>
  `,
})
export class ScrollBeam {
  readonly stops = input.required<BeamStop[]>()
  readonly at = input<number>()
  readonly label = input<string>()
  readonly reach = output<{ id: string; index: number }>()
  /** The class on <us-scroll-beam>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createScrollBeam({
    stops: [] as BeamStop[],
    at: undefined,
    label: undefined,
    onReach: (event) => this.reach.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setStops(this.stops()))
    effect(() => this.controller.setAt(this.at()))
    effect(() => this.controller.setLabel(this.label()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="scroll-beam"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'scroll-beam', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
