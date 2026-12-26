// Generated from registry/pro/horizon-sun/horizon-sun.spec.mjs: edit the spec, then run `pnpm generate`.
// A low sun over still water at dusk, its reflection broken into ripples; the sun follows the pointer along the horizon and flares when held.
// Content: children of <us-horizon-sun>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createHorizonSun } from '@uispace/pro/horizon-sun'

@Component({
  selector: 'us-horizon-sun',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="horizon-sun" data-us [attr.class]="hostClass()">
      <canvas data-slot="horizon-sun-canvas" aria-hidden="true"></canvas>
      <div data-slot="horizon-sun-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class HorizonSun {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  /** The class on <us-horizon-sun>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createHorizonSun({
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
      const el = host.querySelector<HTMLElement>('[data-slot="horizon-sun"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'horizon-sun', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
