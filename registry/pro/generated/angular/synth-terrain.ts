// Generated from registry/pro/synth-terrain/synth-terrain.spec.mjs: edit the spec, then run `pnpm generate`.
// An endless wireframe landscape rolling toward a striped sun; the pointer steers, holding speeds up.
// Content: children of <uv-synth-terrain>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createSynthTerrain } from '@uiverse/pro/synth-terrain'

@Component({
  selector: 'uv-synth-terrain',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="synth-terrain">
      <canvas data-slot="synth-terrain-canvas" aria-hidden="true"></canvas>
      <div data-slot="synth-terrain-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class SynthTerrain {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  protected readonly controller = createSynthTerrain({
    colors: undefined,
    speed: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColors(this.colors()))
    effect(() => this.controller.setSpeed(this.speed()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="synth-terrain"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
