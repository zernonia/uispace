// Generated from registry/pro/bubbles/bubbles.spec.mjs: edit the spec, then run `pnpm generate`.
// Soap bubbles rising and swaying, their films swirling with colour; click one to pop it.
// Content: children of <uv-bubbles>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createBubbles } from '@uiverse/pro/bubbles'

@Component({
  selector: 'uv-bubbles',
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
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="bubbles"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
