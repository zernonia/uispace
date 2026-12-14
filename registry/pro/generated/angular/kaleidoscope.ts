// Generated from registry/pro/kaleidoscope/kaleidoscope.spec.mjs: edit the spec, then run `pnpm generate`.
// A pattern folded into mirrored wedges, always turning; the pointer zooms and turns, holding adds wedges.
// Content: children of <us-kaleidoscope>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createKaleidoscope } from '@uispace/pro/kaleidoscope'

@Component({
  selector: 'us-kaleidoscope',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="kaleidoscope">
      <canvas data-slot="kaleidoscope-canvas" aria-hidden="true"></canvas>
      <div data-slot="kaleidoscope-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class Kaleidoscope {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  protected readonly controller = createKaleidoscope({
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
      const el = host.querySelector<HTMLElement>('[data-slot="kaleidoscope"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'kaleidoscope', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
