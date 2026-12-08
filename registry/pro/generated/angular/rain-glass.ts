// Generated from registry/pro/rain-glass/rain-glass.spec.mjs: edit the spec, then run `pnpm generate`.
// Raindrops sliding down a misted window over blurred city lights; the pointer wipes the mist away.
// Content: children of <uv-rain-glass>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createRainGlass } from '@uiverse/pro/rain-glass'

@Component({
  selector: 'uv-rain-glass',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="rain-glass">
      <canvas data-slot="rain-glass-canvas" aria-hidden="true"></canvas>
      <div data-slot="rain-glass-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class RainGlass {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  protected readonly controller = createRainGlass({
    colors: undefined,
    speed: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColors(this.colors()))
    effect(() => this.controller.setSpeed(this.speed()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="rain-glass"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
