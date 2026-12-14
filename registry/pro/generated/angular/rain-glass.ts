// Generated from registry/pro/rain-glass/rain-glass.spec.mjs: edit the spec, then run `pnpm generate`.
// Raindrops sliding down a misted window over blurred city lights; the pointer wipes the mist away.
// Content: children of <us-rain-glass>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createRainGlass } from '@uispace/pro/rain-glass'

@Component({
  selector: 'us-rain-glass',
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
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="rain-glass"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'rain-glass', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
