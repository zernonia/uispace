// Generated from registry/dot-field/dot-field.spec.mjs: edit the spec, then run `pnpm generate`.
// A WebGL grid of dots that swells around the pointer; a click sends a ripple rolling across it.
// Content: children of <us-dot-field>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createDotField } from '@uispace/scenes/dot-field'

@Component({
  selector: 'us-dot-field',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="dot-field" data-us [attr.class]="hostClass()">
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

  /** The class on <us-dot-field>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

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
