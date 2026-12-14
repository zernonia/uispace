// Generated from registry/pro/truchet/truchet.spec.mjs: edit the spec, then run `pnpm generate`.
// A woven maze of arcs whose tiles keep turning to rewire the paths; tiles turn as the pointer passes.
// Content: children of <us-truchet>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createTruchet } from '@uispace/pro/truchet'

@Component({
  selector: 'us-truchet',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="truchet">
      <canvas data-slot="truchet-canvas" aria-hidden="true"></canvas>
      <div data-slot="truchet-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class Truchet {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  protected readonly controller = createTruchet({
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
      const el = host.querySelector<HTMLElement>('[data-slot="truchet"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'truchet', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
