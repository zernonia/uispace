// Generated from registry/pro/pendulum-wave/pendulum-wave.spec.mjs: edit the spec, then run `pnpm generate`.
// A row of pendulums of slightly different lengths drifting in and out of step into snakes, waves and chaos; a click lets them all go again.
// Content: children of <uv-pendulum-wave>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createPendulumWave } from '@uiverse/pro/pendulum-wave'

@Component({
  selector: 'uv-pendulum-wave',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="pendulum-wave">
      <canvas data-slot="pendulum-wave-canvas" aria-hidden="true"></canvas>
      <div data-slot="pendulum-wave-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class PendulumWave {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  protected readonly controller = createPendulumWave({
    colors: undefined,
    speed: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColors(this.colors()))
    effect(() => this.controller.setSpeed(this.speed()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="pendulum-wave"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
