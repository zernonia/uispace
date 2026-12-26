// Generated from registry/pro/crystal/crystal.spec.mjs: edit the spec, then run `pnpm generate`.
// A faceted gem splitting light into the theme colours inside a cage of glowing edges.
// Content: children of <us-crystal>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createCrystal } from '@uispace/pro/crystal'

@Component({
  selector: 'us-crystal',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="crystal" data-us [attr.class]="hostClass()">
      <canvas data-slot="crystal-canvas" aria-hidden="true"></canvas>
      <div data-slot="crystal-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class Crystal {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  /** The class on <us-crystal>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createCrystal({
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
      const el = host.querySelector<HTMLElement>('[data-slot="crystal"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'crystal', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
