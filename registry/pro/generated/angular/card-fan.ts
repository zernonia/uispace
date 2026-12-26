// Generated from registry/pro/card-fan/card-fan.spec.mjs: edit the spec, then run `pnpm generate`.
// A hand of glossy cards fanned out in 3D; the card under the pointer rises toward you and a click riffles them into a new order.
// Content: children of <us-card-fan>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createCardFan } from '@uispace/pro/card-fan'

@Component({
  selector: 'us-card-fan',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="card-fan" data-us [attr.class]="hostClass()">
      <canvas data-slot="card-fan-canvas" aria-hidden="true"></canvas>
      <div data-slot="card-fan-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class CardFan {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  /** The class on <us-card-fan>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createCardFan({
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
      const el = host.querySelector<HTMLElement>('[data-slot="card-fan"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'card-fan', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
