// Generated from registry/pro/breathing-sphere/breathing-sphere.spec.mjs: edit the spec, then run `pnpm generate`.
// A sphere of dots that slowly breathes; dots rise toward the pointer, holding makes it hold its breath.
// Content: children of <uv-breathing-sphere>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createBreathingSphere } from '@uiverse/pro/breathing-sphere'

@Component({
  selector: 'uv-breathing-sphere',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="breathing-sphere">
      <canvas data-slot="breathing-sphere-canvas" aria-hidden="true"></canvas>
      <div data-slot="breathing-sphere-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class BreathingSphere {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  protected readonly controller = createBreathingSphere({
    colors: undefined,
    speed: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColors(this.colors()))
    effect(() => this.controller.setSpeed(this.speed()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="breathing-sphere"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
