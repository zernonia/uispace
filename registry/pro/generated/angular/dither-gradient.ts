// Generated from registry/pro/dither-gradient/dither-gradient.spec.mjs: edit the spec, then run `pnpm generate`.
// A glowing gradient through an 8x8 ordered dither in retro pixels; the pointer is a spotlight.
// Content: children of <uv-dither-gradient>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createDitherGradient } from '@uiverse/pro/dither-gradient'

@Component({
  selector: 'uv-dither-gradient',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="dither-gradient">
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
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="dither-gradient"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
