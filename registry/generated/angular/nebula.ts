// Generated from registry/nebula/nebula.spec.mjs: edit the spec, then run `pnpm generate`.
// Layered clouds of glowing gas over a star field with pointer parallax; holding lights a new star.
// Content: children of <us-nebula>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createNebula } from '@uispace/scenes/nebula'

@Component({
  selector: 'us-nebula',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="nebula" data-us [attr.class]="hostClass()">
      <canvas data-slot="nebula-canvas" aria-hidden="true"></canvas>
      <div data-slot="nebula-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class Nebula {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  /** The class on <us-nebula>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createNebula({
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
      const el = host.querySelector<HTMLElement>('[data-slot="nebula"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'nebula', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
