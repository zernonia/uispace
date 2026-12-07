// Generated from registry/pro/starfield/starfield.spec.mjs: edit the spec, then run `pnpm generate`.
// Stars rushing past; the pointer steers, and holding it down engages warp.
// Content: children of <uv-starfield>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createStarfield } from '@uiverse/pro/starfield'

@Component({
  selector: 'uv-starfield',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="starfield">
      <canvas data-slot="starfield-canvas" aria-hidden="true"></canvas>
      <div data-slot="starfield-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class Starfield {
  readonly color = input<string>()

  protected readonly controller = createStarfield({
    color: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColor(this.color()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="starfield"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
