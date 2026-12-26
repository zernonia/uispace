// Generated from registry/pro/isometric-city/isometric-city.spec.mjs: edit the spec, then run `pnpm generate`.
// A block of towers whose windows light up at dusk, turning slowly; the pointer turns it and a click sends a wave of lights.
// Content: children of <us-isometric-city>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createIsometricCity } from '@uispace/pro/isometric-city'

@Component({
  selector: 'us-isometric-city',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="isometric-city" data-us [attr.class]="hostClass()">
      <canvas data-slot="isometric-city-canvas" aria-hidden="true"></canvas>
      <div data-slot="isometric-city-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class IsometricCity {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  /** The class on <us-isometric-city>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createIsometricCity({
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
      const el = host.querySelector<HTMLElement>('[data-slot="isometric-city"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'isometric-city', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
