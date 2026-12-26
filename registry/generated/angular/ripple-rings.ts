// Generated from registry/ripple-rings/ripple-rings.spec.mjs: edit the spec, then run `pnpm generate`.
// A dark pool where every click drops a stone; rings spread, cross and catch the light.
// Content: children of <us-ripple-rings>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createRippleRings } from '@uispace/scenes/ripple-rings'

@Component({
  selector: 'us-ripple-rings',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="ripple-rings" data-us [attr.class]="hostClass()">
      <canvas data-slot="ripple-rings-canvas" aria-hidden="true"></canvas>
      <div data-slot="ripple-rings-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class RippleRings {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  /** The class on <us-ripple-rings>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createRippleRings({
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
      const el = host.querySelector<HTMLElement>('[data-slot="ripple-rings"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'ripple-rings', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
