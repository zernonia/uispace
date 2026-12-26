// Generated from registry/pro/ringed-planet/ringed-planet.spec.mjs: edit the spec, then run `pnpm generate`.
// A banded gas giant with a wide ring of dust and ice; the pointer tilts the view and holding spins the rings faster.
// Content: children of <us-ringed-planet>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createRingedPlanet } from '@uispace/pro/ringed-planet'

@Component({
  selector: 'us-ringed-planet',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="ringed-planet" data-us [attr.class]="hostClass()">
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

  /** The class on <us-ringed-planet>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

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
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="ringed-planet"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'ringed-planet', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
