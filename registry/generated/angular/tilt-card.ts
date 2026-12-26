// Generated from registry/tilt-card/tilt-card.spec.mjs: edit the spec, then run `pnpm generate`.
// A card that turns toward the pointer in 3D, with glare where the light catches it.
// Content: children of <us-tilt-card>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createTiltCard } from '@uispace/core/tilt-card'

@Component({
  selector: 'us-tilt-card',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="tilt-card" data-us [attr.class]="hostClass()">
      <div data-slot="tilt-card-inner">
        <ng-content>

        </ng-content>
        <span data-slot="tilt-card-glare" aria-hidden="true"></span>
      </div>
    </div>
  `,
})
export class TiltCard {
  readonly max = input<number>()

  /** The class on <us-tilt-card>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createTiltCard({
    max: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setMax(this.max()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="tilt-card"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'tilt-card', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
