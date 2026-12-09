// Generated from registry/pro/ringed-planet/ringed-planet.spec.mjs: edit the spec, then run `pnpm generate`.
// A banded gas giant with a wide ring of dust and ice; the pointer tilts the view and holding spins the rings faster.
// Content: children of <uv-ringed-planet>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createRingedPlanet } from '@uiverse/pro/ringed-planet'

@Component({
  selector: 'uv-ringed-planet',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="ringed-planet">
      <canvas data-slot="ringed-planet-canvas" aria-hidden="true"></canvas>
      <div data-slot="ringed-planet-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class RingedPlanet {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  protected readonly controller = createRingedPlanet({
    colors: undefined,
    speed: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColors(this.colors()))
    effect(() => this.controller.setSpeed(this.speed()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="ringed-planet"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
