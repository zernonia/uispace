// Generated from registry/pro/keycaps/keycaps.spec.mjs: edit the spec, then run `pnpm generate`.
// A slice of a mechanical keyboard whose keys sink under the pointer and spring back with glowing legends; a click ripples keypresses across it.
// Content: children of <uv-keycaps>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createKeycaps } from '@uiverse/pro/keycaps'

@Component({
  selector: 'uv-keycaps',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="keycaps">
      <canvas data-slot="keycaps-canvas" aria-hidden="true"></canvas>
      <div data-slot="keycaps-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class Keycaps {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  protected readonly controller = createKeycaps({
    colors: undefined,
    speed: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColors(this.colors()))
    effect(() => this.controller.setSpeed(this.speed()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="keycaps"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
