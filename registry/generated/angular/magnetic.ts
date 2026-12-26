// Generated from registry/magnetic/magnetic.spec.mjs: edit the spec, then run `pnpm generate`.
// Whatever you put inside leans toward a nearby pointer and springs back when it leaves.
// Content: children of <us-magnetic>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createMagnetic } from '@uispace/core/magnetic'

@Component({
  selector: 'us-magnetic',
  host: { style: 'display: contents' },
  template: `
    <span data-slot="magnetic" data-us [attr.class]="hostClass()">
      <span data-slot="magnetic-content">
        <ng-content>

        </ng-content>
      </span>
    </span>
  `,
})
export class Magnetic {
  readonly strength = input<number>()

  /** The class on <us-magnetic>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createMagnetic({
    strength: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setStrength(this.strength()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="magnetic"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'magnetic', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
