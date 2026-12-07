// Generated from registry/pro/ripple-rings/ripple-rings.spec.mjs: edit the spec, then run `pnpm generate`.
// A dark pool where every click drops a stone; rings spread, cross and catch the light.
// Content: children of <uv-ripple-rings>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createRippleRings } from '@uiverse/pro/ripple-rings'

@Component({
  selector: 'uv-ripple-rings',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="ripple-rings">
      <canvas data-slot="ripple-rings-canvas" aria-hidden="true"></canvas>
      <div data-slot="ripple-rings-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class RippleRings {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  protected readonly controller = createRippleRings({
    colors: undefined,
    speed: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColors(this.colors()))
    effect(() => this.controller.setSpeed(this.speed()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="ripple-rings"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
