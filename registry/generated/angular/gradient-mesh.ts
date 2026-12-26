// Generated from registry/gradient-mesh/gradient-mesh.spec.mjs: edit the spec, then run `pnpm generate`.
// Soft blobs of the theme colours drifting and folding together with fine grain; one follows the pointer.
// Content: children of <us-gradient-mesh>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createGradientMesh } from '@uispace/scenes/gradient-mesh'

@Component({
  selector: 'us-gradient-mesh',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="gradient-mesh" data-us [attr.class]="hostClass()">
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

  /** The class on <us-gradient-mesh>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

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
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="gradient-mesh"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'gradient-mesh', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
