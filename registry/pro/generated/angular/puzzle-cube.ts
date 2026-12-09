// Generated from registry/pro/puzzle-cube/puzzle-cube.spec.mjs: edit the spec, then run `pnpm generate`.
// A 3×3 twisty cube turning one layer at a time on its own; the pointer turns the cube and a click twists faster.
// Content: children of <uv-puzzle-cube>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createPuzzleCube } from '@uiverse/pro/puzzle-cube'

@Component({
  selector: 'uv-puzzle-cube',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="puzzle-cube">
      <canvas data-slot="puzzle-cube-canvas" aria-hidden="true"></canvas>
      <div data-slot="puzzle-cube-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class PuzzleCube {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  protected readonly controller = createPuzzleCube({
    colors: undefined,
    speed: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColors(this.colors()))
    effect(() => this.controller.setSpeed(this.speed()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="puzzle-cube"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
