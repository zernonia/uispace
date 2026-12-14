// Generated from registry/constellation/constellation.spec.mjs: edit the spec, then run `pnpm generate`.
// Stars drifting in depth, linked by faint lines when close; stars near the pointer light up and a click sends a pulse.
// Content: children of <us-constellation>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createConstellation } from '@uispace/scenes/constellation'

@Component({
  selector: 'us-constellation',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="constellation">
      <canvas data-slot="constellation-canvas" aria-hidden="true"></canvas>
      <div data-slot="constellation-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class Constellation {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  protected readonly controller = createConstellation({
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
      const el = host.querySelector<HTMLElement>('[data-slot="constellation"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'constellation', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
