// Generated from registry/starfield/starfield.spec.mjs: edit the spec, then run `pnpm generate`.
// Stars rushing past; the pointer steers, and holding it down engages warp.
// Content: children of <us-starfield>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createStarfield } from '@uispace/scenes/starfield'

@Component({
  selector: 'us-starfield',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="starfield" data-us [attr.class]="hostClass()">
      <canvas data-slot="starfield-canvas" aria-hidden="true"></canvas>
      <div data-slot="starfield-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class Starfield {
  readonly color = input<string>()

  /** The class on <us-starfield>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createStarfield({
    color: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColor(this.color()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="starfield"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'starfield', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
