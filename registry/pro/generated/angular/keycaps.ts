// Generated from registry/pro/keycaps/keycaps.spec.mjs: edit the spec, then run `pnpm generate`.
// A slice of a mechanical keyboard whose keys sink under the pointer and spring back with glowing legends; a click ripples keypresses across it.
// Content: children of <us-keycaps>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createKeycaps } from '@uispace/pro/keycaps'

@Component({
  selector: 'us-keycaps',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="keycaps" data-us [attr.class]="hostClass()">
      <canvas data-slot="keycaps-canvas" aria-hidden="true"></canvas>
      <div data-slot="keycaps-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class Keycaps {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  /** The class on <us-keycaps>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createKeycaps({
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
      const el = host.querySelector<HTMLElement>('[data-slot="keycaps"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'keycaps', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
