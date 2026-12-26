// Generated from registry/pro/metaballs/metaballs.spec.mjs: edit the spec, then run `pnpm generate`.
// A WebGL background of liquid blobs that drift and merge; one follows the pointer and pulls the rest in.
// Content: children of <us-metaballs>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createMetaballs } from '@uispace/pro/metaballs'

@Component({
  selector: 'us-metaballs',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="metaballs" data-us [attr.class]="hostClass()">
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

  /** The class on <us-metaballs>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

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
