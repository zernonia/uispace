// Generated from registry/halftone/halftone.spec.mjs: edit the spec, then run `pnpm generate`.
// Print-style dots whose size follows a slow gradient and swells into a lens around the pointer.
// Content: children of <us-halftone>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createHalftone } from '@uispace/scenes/halftone'

@Component({
  selector: 'us-halftone',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="halftone" data-us [attr.class]="hostClass()">
      <canvas data-slot="halftone-canvas" aria-hidden="true"></canvas>
      <div data-slot="halftone-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class Halftone {
  readonly color = input<string>()

  /** The class on <us-halftone>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createHalftone({
    color: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColor(this.color()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="halftone"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'halftone', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
