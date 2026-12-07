// Generated from registry/pro/caustics/caustics.spec.mjs: edit the spec, then run `pnpm generate`.
// The shifting web of light on a pool floor; the pointer drags a ripple through the water.
// Content: children of <uv-caustics>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createCaustics } from '@uiverse/pro/caustics'

@Component({
  selector: 'uv-caustics',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="caustics">
      <canvas data-slot="caustics-canvas" aria-hidden="true"></canvas>
      <div data-slot="caustics-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class Caustics {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  protected readonly controller = createCaustics({
    colors: undefined,
    speed: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColors(this.colors()))
    effect(() => this.controller.setSpeed(this.speed()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="caustics"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
