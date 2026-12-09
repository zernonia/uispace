// Generated from registry/pro/snow-globe/snow-globe.spec.mjs: edit the spec, then run `pnpm generate`.
// A glass globe around a tiny winter forest with snow drifting down; click to shake it and watch the snow settle.
// Content: children of <uv-snow-globe>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createSnowGlobe } from '@uiverse/pro/snow-globe'

@Component({
  selector: 'uv-snow-globe',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="snow-globe">
      <canvas data-slot="snow-globe-canvas" aria-hidden="true"></canvas>
      <div data-slot="snow-globe-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class SnowGlobe {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  protected readonly controller = createSnowGlobe({
    colors: undefined,
    speed: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColors(this.colors()))
    effect(() => this.controller.setSpeed(this.speed()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="snow-globe"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
