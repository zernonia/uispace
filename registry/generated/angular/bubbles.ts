// Generated from registry/bubbles/bubbles.spec.mjs: edit the spec, then run `pnpm generate`.
// Soap bubbles rising and swaying, their films swirling with colour; click one to pop it.
// Content: children of <us-bubbles>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createBubbles } from '@uispace/scenes/bubbles'

@Component({
  selector: 'us-bubbles',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="bubbles">
      <canvas data-slot="bubbles-canvas" aria-hidden="true"></canvas>
      <div data-slot="bubbles-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class Bubbles {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  protected readonly controller = createBubbles({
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
      const el = host.querySelector<HTMLElement>('[data-slot="bubbles"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'bubbles', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
