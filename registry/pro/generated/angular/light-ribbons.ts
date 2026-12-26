// Generated from registry/pro/light-ribbons/light-ribbons.spec.mjs: edit the spec, then run `pnpm generate`.
// Silky ribbons of light weaving and twisting; they bend toward the pointer and dance while held.
// Content: children of <us-light-ribbons>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createLightRibbons } from '@uispace/pro/light-ribbons'

@Component({
  selector: 'us-light-ribbons',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="light-ribbons" data-us [attr.class]="hostClass()">
      <canvas data-slot="light-ribbons-canvas" aria-hidden="true"></canvas>
      <div data-slot="light-ribbons-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class LightRibbons {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  /** The class on <us-light-ribbons>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createLightRibbons({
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
      const el = host.querySelector<HTMLElement>('[data-slot="light-ribbons"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'light-ribbons', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
