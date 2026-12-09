// Generated from registry/pro/point-wave/point-wave.spec.mjs: edit the spec, then run `pnpm generate`.
// A sea of glowing points rolling in waves; a swell rises under the pointer and each click drops a spreading ring.
// Content: children of <uv-point-wave>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createPointWave } from '@uiverse/pro/point-wave'

@Component({
  selector: 'uv-point-wave',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="point-wave">
      <canvas data-slot="point-wave-canvas" aria-hidden="true"></canvas>
      <div data-slot="point-wave-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class PointWave {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  protected readonly controller = createPointWave({
    colors: undefined,
    speed: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColors(this.colors()))
    effect(() => this.controller.setSpeed(this.speed()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="point-wave"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
