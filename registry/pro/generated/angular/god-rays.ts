// Generated from registry/pro/god-rays/god-rays.spec.mjs: edit the spec, then run `pnpm generate`.
// Shafts of light breaking through a drifting canopy with dust in the beams; the pointer moves the light.
// Content: children of <us-god-rays>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createGodRays } from '@uispace/pro/god-rays'

@Component({
  selector: 'us-god-rays',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="god-rays" data-us [attr.class]="hostClass()">
      <canvas data-slot="god-rays-canvas" aria-hidden="true"></canvas>
      <div data-slot="god-rays-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class GodRays {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  /** The class on <us-god-rays>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createGodRays({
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
      const el = host.querySelector<HTMLElement>('[data-slot="god-rays"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'god-rays', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
