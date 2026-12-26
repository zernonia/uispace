// Generated from registry/topography/topography.spec.mjs: edit the spec, then run `pnpm generate`.
// An animated contour map with heavier index lines; the pointer raises a hill, holding raises it higher.
// Content: children of <us-topography>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createTopography } from '@uispace/scenes/topography'

@Component({
  selector: 'us-topography',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="topography" data-us [attr.class]="hostClass()">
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

  /** The class on <us-topography>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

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
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="topography"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'topography', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
