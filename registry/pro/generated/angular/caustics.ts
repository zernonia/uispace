// Generated from registry/pro/caustics/caustics.spec.mjs: edit the spec, then run `pnpm generate`.
// The shifting web of light on a pool floor; the pointer drags a ripple through the water.
// Content: children of <us-caustics>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createCaustics } from '@uispace/pro/caustics'

@Component({
  selector: 'us-caustics',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="caustics" data-us [attr.class]="hostClass()">
      <canvas data-slot="caustics-canvas" aria-hidden="true"></canvas>
      <div data-slot="caustics-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class Caustics {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  /** The class on <us-caustics>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createCaustics({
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
      const el = host.querySelector<HTMLElement>('[data-slot="caustics"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'caustics', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
