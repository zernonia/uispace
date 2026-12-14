// Generated from registry/dot-field/dot-field.spec.mjs: edit the spec, then run `pnpm generate`.
// A WebGL grid of dots that swells around the pointer; a click sends a ripple rolling across it.
// Content: children of <us-dot-field>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createDotField } from '@uispace/scenes/dot-field'

@Component({
  selector: 'us-dot-field',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="dot-field">
      <canvas data-slot="dot-field-canvas" aria-hidden="true"></canvas>
      <div data-slot="dot-field-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class DotField {
  readonly color = input<string>()

  protected readonly controller = createDotField({
    color: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColor(this.color()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="dot-field"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'dot-field', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
