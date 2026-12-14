// Generated from registry/pro/low-poly-planet/low-poly-planet.spec.mjs: edit the spec, then run `pnpm generate`.
// A faceted little world with seas, peaks, clouds and an atmosphere; the pointer turns it, holding spins it.
// Content: children of <us-low-poly-planet>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createLowPolyPlanet } from '@uispace/pro/low-poly-planet'

@Component({
  selector: 'us-low-poly-planet',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="low-poly-planet">
      <canvas data-slot="low-poly-planet-canvas" aria-hidden="true"></canvas>
      <div data-slot="low-poly-planet-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class LowPolyPlanet {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  protected readonly controller = createLowPolyPlanet({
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
      const el = host.querySelector<HTMLElement>('[data-slot="low-poly-planet"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'low-poly-planet', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
