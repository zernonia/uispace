// Generated from registry/pro/horizon-sun/horizon-sun.spec.mjs: edit the spec, then run `pnpm generate`.
// A low sun over still water at dusk, its reflection broken into ripples; the sun follows the pointer along the horizon and flares when held.
// Content: children of <uv-horizon-sun>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createHorizonSun } from '@uiverse/pro/horizon-sun'

@Component({
  selector: 'uv-horizon-sun',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="horizon-sun">
      <canvas data-slot="horizon-sun-canvas" aria-hidden="true"></canvas>
      <div data-slot="horizon-sun-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class HorizonSun {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  protected readonly controller = createHorizonSun({
    colors: undefined,
    speed: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColors(this.colors()))
    effect(() => this.controller.setSpeed(this.speed()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="horizon-sun"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
