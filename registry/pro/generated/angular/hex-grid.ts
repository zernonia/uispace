// Generated from registry/pro/hex-grid/hex-grid.spec.mjs: edit the spec, then run `pnpm generate`.
// A honeycomb lighting up in slow waves; cells glow near the pointer and a click sends a shockwave.
// Content: children of <uv-hex-grid>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createHexGrid } from '@uiverse/pro/hex-grid'

@Component({
  selector: 'uv-hex-grid',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="hex-grid">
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
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="hex-grid"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
