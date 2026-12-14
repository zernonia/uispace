// Generated from registry/pro/voronoi/voronoi.spec.mjs: edit the spec, then run `pnpm generate`.
// Living cells with glowing seams; the cell under the pointer lights up, holding makes them shiver.
// Content: children of <us-voronoi>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createVoronoi } from '@uispace/pro/voronoi'

@Component({
  selector: 'us-voronoi',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="voronoi">
      <canvas data-slot="voronoi-canvas" aria-hidden="true"></canvas>
      <div data-slot="voronoi-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class Voronoi {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  protected readonly controller = createVoronoi({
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
      const el = host.querySelector<HTMLElement>('[data-slot="voronoi"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'voronoi', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
