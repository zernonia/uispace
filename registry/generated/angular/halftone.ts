// Generated from registry/halftone/halftone.spec.mjs: edit the spec, then run `pnpm generate`.
// Print-style dots whose size follows a slow gradient and swells into a lens around the pointer.
// Content: children of <us-halftone>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createHalftone } from '@uispace/scenes/halftone'

@Component({
  selector: 'us-halftone',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="halftone">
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
