// Generated from registry/pro/hex-grid/hex-grid.spec.mjs: edit the spec, then run `pnpm generate`.
// A honeycomb lighting up in slow waves; cells glow near the pointer and a click sends a shockwave.
// Content: children of <us-hex-grid>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createHexGrid } from '@uispace/pro/hex-grid'

@Component({
  selector: 'us-hex-grid',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="hex-grid" data-us [attr.class]="hostClass()">
      <canvas data-slot="hex-grid-canvas" aria-hidden="true"></canvas>
      <div data-slot="hex-grid-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class HexGrid {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  /** The class on <us-hex-grid>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createHexGrid({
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
      const el = host.querySelector<HTMLElement>('[data-slot="hex-grid"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'hex-grid', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
