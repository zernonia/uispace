// Generated from registry/pro/ferrofluid/ferrofluid.spec.mjs: edit the spec, then run `pnpm generate`.
// A glossy drop of magnetic fluid growing spikes toward the pointer; holding pulls harder.
// Content: children of <us-ferrofluid>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createFerrofluid } from '@uispace/pro/ferrofluid'

@Component({
  selector: 'us-ferrofluid',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="ferrofluid" data-us [attr.class]="hostClass()">
      <canvas data-slot="ferrofluid-canvas" aria-hidden="true"></canvas>
      <div data-slot="ferrofluid-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class Ferrofluid {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  /** The class on <us-ferrofluid>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createFerrofluid({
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
      const el = host.querySelector<HTMLElement>('[data-slot="ferrofluid"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'ferrofluid', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
