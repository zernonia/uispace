// Generated from registry/neon-grid/neon-grid.spec.mjs: edit the spec, then run `pnpm generate`.
// A glowing floor grid to the horizon; it lights up near the pointer and a click sends a ring across it.
// Content: children of <us-neon-grid>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createNeonGrid } from '@uispace/scenes/neon-grid'

@Component({
  selector: 'us-neon-grid',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="neon-grid" data-us [attr.class]="hostClass()">
      <canvas data-slot="neon-grid-canvas" aria-hidden="true"></canvas>
      <div data-slot="neon-grid-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class NeonGrid {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  /** The class on <us-neon-grid>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createNeonGrid({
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
      const el = host.querySelector<HTMLElement>('[data-slot="neon-grid"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'neon-grid', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
