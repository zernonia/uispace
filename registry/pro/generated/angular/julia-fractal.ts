// Generated from registry/pro/julia-fractal/julia-fractal.spec.mjs: edit the spec, then run `pnpm generate`.
// An endlessly shifting Julia set; the pointer sets its constant and holding zooms in.
// Content: children of <uv-julia-fractal>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createJuliaFractal } from '@uiverse/pro/julia-fractal'

@Component({
  selector: 'uv-julia-fractal',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="julia-fractal">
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
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="julia-fractal"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
