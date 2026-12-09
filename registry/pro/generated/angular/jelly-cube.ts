// Generated from registry/pro/jelly-cube/jelly-cube.spec.mjs: edit the spec, then run `pnpm generate`.
// A translucent gummy cube that dents where pressed and jiggles back into shape when let go.
// Content: children of <uv-jelly-cube>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createJellyCube } from '@uiverse/pro/jelly-cube'

@Component({
  selector: 'uv-jelly-cube',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="jelly-cube">
      <canvas data-slot="jelly-cube-canvas" aria-hidden="true"></canvas>
      <div data-slot="jelly-cube-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class JellyCube {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  protected readonly controller = createJellyCube({
    colors: undefined,
    speed: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColors(this.colors()))
    effect(() => this.controller.setSpeed(this.speed()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="jelly-cube"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
