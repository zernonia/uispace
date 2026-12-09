// Generated from registry/pro/sand-dunes/sand-dunes.spec.mjs: edit the spec, then run `pnpm generate`.
// Rolling dunes at golden hour with sand streaming off the crests as the camera glides over them; the pointer steers and holding lifts the wind.
// Content: children of <uv-sand-dunes>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createSandDunes } from '@uiverse/pro/sand-dunes'

@Component({
  selector: 'uv-sand-dunes',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="sand-dunes">
      <canvas data-slot="sand-dunes-canvas" aria-hidden="true"></canvas>
      <div data-slot="sand-dunes-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class SandDunes {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  protected readonly controller = createSandDunes({
    colors: undefined,
    speed: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColors(this.colors()))
    effect(() => this.controller.setSpeed(this.speed()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="sand-dunes"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
