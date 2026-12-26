// Generated from registry/pro/hourglass/hourglass.spec.mjs: edit the spec, then run `pnpm generate`.
// Sand pouring in a thin stream from one bulb to the other as a pile grows below; a click flips the glass with a spin.
// Content: children of <us-hourglass>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createHourglass } from '@uispace/pro/hourglass'

@Component({
  selector: 'us-hourglass',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="hourglass" data-us [attr.class]="hostClass()">
      <canvas data-slot="hourglass-canvas" aria-hidden="true"></canvas>
      <div data-slot="hourglass-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class Hourglass {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  /** The class on <us-hourglass>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createHourglass({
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
      const el = host.querySelector<HTMLElement>('[data-slot="hourglass"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'hourglass', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
