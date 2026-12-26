// Generated from registry/pro/orrery/orrery.spec.mjs: edit the spec, then run `pnpm generate`.
// A brass clockwork solar system with planets on arms turning around a glowing sun; the pointer tilts it and a click winds it up.
// Content: children of <us-orrery>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createOrrery } from '@uispace/pro/orrery'

@Component({
  selector: 'us-orrery',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="orrery" data-us [attr.class]="hostClass()">
      <canvas data-slot="orrery-canvas" aria-hidden="true"></canvas>
      <div data-slot="orrery-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class Orrery {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  /** The class on <us-orrery>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createOrrery({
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
      const el = host.querySelector<HTMLElement>('[data-slot="orrery"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'orrery', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
