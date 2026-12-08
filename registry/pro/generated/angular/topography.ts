// Generated from registry/pro/topography/topography.spec.mjs: edit the spec, then run `pnpm generate`.
// An animated contour map with heavier index lines; the pointer raises a hill, holding raises it higher.
// Content: children of <uv-topography>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createTopography } from '@uiverse/pro/topography'

@Component({
  selector: 'uv-topography',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="topography">
      <canvas data-slot="topography-canvas" aria-hidden="true"></canvas>
      <div data-slot="topography-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class Topography {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  protected readonly controller = createTopography({
    colors: undefined,
    speed: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColors(this.colors()))
    effect(() => this.controller.setSpeed(this.speed()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="topography"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
