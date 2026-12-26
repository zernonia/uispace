// Generated from registry/compare-slider/compare-slider.spec.mjs: edit the spec, then run `pnpm generate`.
// Two layers, before and after: drag anywhere (or use the arrow keys) to wipe between them.
// Slot "before": an element with slot="before"
// Slot "after": an element with slot="after"
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createCompareSlider } from '@uispace/core/compare-slider'

@Component({
  selector: 'us-compare-slider',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="compare-slider" tabindex="0" role="slider" aria-label="Before and after" aria-valuemin="0" aria-valuemax="100" data-us [attr.aria-valuenow]="state().rounded" [attr.aria-valuetext]="state().label" [attr.class]="hostClass()">
      <div data-slot="compare-slider-after">
        <ng-content select="[slot=after]">

        </ng-content>
      </div>
      <div data-slot="compare-slider-before">
        <ng-content select="[slot=before]">

        </ng-content>
      </div>
      <span data-slot="compare-slider-handle" aria-hidden="true"></span>
    </div>
  `,
})
export class CompareSlider {
  readonly position = input<number>()
  readonly change = output<{ position: number }>()
  /** The class on <us-compare-slider>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createCompareSlider({
    position: undefined,
    onChange: (event) => this.change.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setPosition(this.position()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="compare-slider"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'compare-slider', controller: this.controller })
      el.addEventListener('change', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
