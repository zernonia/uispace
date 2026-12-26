// Generated from registry/pro/plasma/plasma.spec.mjs: edit the spec, then run `pnpm generate`.
// Interfering sine fields in the theme colours; the pointer adds its own wave source.
// Content: children of <us-plasma>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createPlasma } from '@uispace/pro/plasma'

@Component({
  selector: 'us-plasma',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="plasma" data-us [attr.class]="hostClass()">
      <canvas data-slot="plasma-canvas" aria-hidden="true"></canvas>
      <div data-slot="plasma-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class Plasma {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  /** The class on <us-plasma>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createPlasma({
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
      const el = host.querySelector<HTMLElement>('[data-slot="plasma"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'plasma', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
