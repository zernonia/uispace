// Generated from registry/pro/god-rays/god-rays.spec.mjs: edit the spec, then run `pnpm generate`.
// Shafts of light breaking through a drifting canopy with dust in the beams; the pointer moves the light.
// Content: children of <uv-god-rays>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createGodRays } from '@uiverse/pro/god-rays'

@Component({
  selector: 'uv-god-rays',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="god-rays">
      <canvas data-slot="god-rays-canvas" aria-hidden="true"></canvas>
      <div data-slot="god-rays-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class GodRays {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  protected readonly controller = createGodRays({
    colors: undefined,
    speed: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColors(this.colors()))
    effect(() => this.controller.setSpeed(this.speed()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="god-rays"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
