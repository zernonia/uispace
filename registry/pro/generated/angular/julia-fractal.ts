// Generated from registry/pro/julia-fractal/julia-fractal.spec.mjs: edit the spec, then run `pnpm generate`.
// An endlessly shifting Julia set; the pointer sets its constant and holding zooms in.
// Content: children of <us-julia-fractal>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createJuliaFractal } from '@uispace/pro/julia-fractal'

@Component({
  selector: 'us-julia-fractal',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="julia-fractal" data-us [attr.class]="hostClass()">
      <canvas data-slot="julia-fractal-canvas" aria-hidden="true"></canvas>
      <div data-slot="julia-fractal-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class JuliaFractal {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  /** The class on <us-julia-fractal>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createJuliaFractal({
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
      const el = host.querySelector<HTMLElement>('[data-slot="julia-fractal"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'julia-fractal', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
