// Generated from registry/pro/iridescent-knot/iridescent-knot.spec.mjs: edit the spec, then run `pnpm generate`.
// A torus knot in thin-film colours, like oil on chrome; the pointer tilts it and holding winds it up.
// Content: children of <us-iridescent-knot>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createIridescentKnot } from '@uispace/pro/iridescent-knot'

@Component({
  selector: 'us-iridescent-knot',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="iridescent-knot">
      <canvas data-slot="iridescent-knot-canvas" aria-hidden="true"></canvas>
      <div data-slot="iridescent-knot-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class IridescentKnot {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  protected readonly controller = createIridescentKnot({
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
      const el = host.querySelector<HTMLElement>('[data-slot="iridescent-knot"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'iridescent-knot', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
