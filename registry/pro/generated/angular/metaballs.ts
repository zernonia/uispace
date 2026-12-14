// Generated from registry/pro/metaballs/metaballs.spec.mjs: edit the spec, then run `pnpm generate`.
// A WebGL background of liquid blobs that drift and merge; one follows the pointer and pulls the rest in.
// Content: children of <us-metaballs>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createMetaballs } from '@uispace/pro/metaballs'

@Component({
  selector: 'us-metaballs',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="metaballs">
      <canvas data-slot="metaballs-canvas" aria-hidden="true"></canvas>
      <div data-slot="metaballs-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class Metaballs {
  readonly colors = input<string[]>()

  protected readonly controller = createMetaballs({
    colors: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColors(this.colors()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="metaballs"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'metaballs', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
