// Generated from registry/pro/dither-gradient/dither-gradient.spec.mjs: edit the spec, then run `pnpm generate`.
// A glowing gradient through an 8x8 ordered dither in retro pixels; the pointer is a spotlight.
// Content: children of <us-dither-gradient>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createDitherGradient } from '@uispace/pro/dither-gradient'

@Component({
  selector: 'us-dither-gradient',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="dither-gradient" data-us [attr.class]="hostClass()">
      <canvas data-slot="dither-gradient-canvas" aria-hidden="true"></canvas>
      <div data-slot="dither-gradient-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class DitherGradient {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  /** The class on <us-dither-gradient>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createDitherGradient({
    colors: undefined,
    speed: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColors(this.colors()))
    effect(() => this.controller.setSpeed(this.speed()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="dither-gradient"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'dither-gradient', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
