// Generated from registry/pro/isometric-city/isometric-city.spec.mjs: edit the spec, then run `pnpm generate`.
// A block of towers whose windows light up at dusk, turning slowly; the pointer turns it and a click sends a wave of lights.
// Content: children of <uv-isometric-city>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createIsometricCity } from '@uiverse/pro/isometric-city'

@Component({
  selector: 'uv-isometric-city',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="isometric-city">
      <canvas data-slot="isometric-city-canvas" aria-hidden="true"></canvas>
      <div data-slot="isometric-city-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class IsometricCity {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  protected readonly controller = createIsometricCity({
    colors: undefined,
    speed: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColors(this.colors()))
    effect(() => this.controller.setSpeed(this.speed()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="isometric-city"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
