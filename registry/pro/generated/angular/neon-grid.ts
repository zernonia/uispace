// Generated from registry/pro/neon-grid/neon-grid.spec.mjs: edit the spec, then run `pnpm generate`.
// A glowing floor grid to the horizon; it lights up near the pointer and a click sends a ring across it.
// Content: children of <uv-neon-grid>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createNeonGrid } from '@uiverse/pro/neon-grid'

@Component({
  selector: 'uv-neon-grid',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="neon-grid">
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
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="neon-grid"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
