// Generated from registry/pro/shatter-sphere/shatter-sphere.spec.mjs: edit the spec, then run `pnpm generate`.
// A faceted sphere that cracks into turning shards on a click and pulls itself back together; shards lift toward the pointer.
// Content: children of <uv-shatter-sphere>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createShatterSphere } from '@uiverse/pro/shatter-sphere'

@Component({
  selector: 'uv-shatter-sphere',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="shatter-sphere">
      <canvas data-slot="shatter-sphere-canvas" aria-hidden="true"></canvas>
      <div data-slot="shatter-sphere-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class ShatterSphere {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  protected readonly controller = createShatterSphere({
    colors: undefined,
    speed: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColors(this.colors()))
    effect(() => this.controller.setSpeed(this.speed()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="shatter-sphere"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
