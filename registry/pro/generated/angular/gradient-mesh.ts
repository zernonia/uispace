// Generated from registry/pro/gradient-mesh/gradient-mesh.spec.mjs: edit the spec, then run `pnpm generate`.
// Soft blobs of the theme colours drifting and folding together with fine grain; one follows the pointer.
// Content: children of <uv-gradient-mesh>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createGradientMesh } from '@uiverse/pro/gradient-mesh'

@Component({
  selector: 'uv-gradient-mesh',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="gradient-mesh">
      <canvas data-slot="gradient-mesh-canvas" aria-hidden="true"></canvas>
      <div data-slot="gradient-mesh-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class GradientMesh {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  protected readonly controller = createGradientMesh({
    colors: undefined,
    speed: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColors(this.colors()))
    effect(() => this.controller.setSpeed(this.speed()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="gradient-mesh"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
