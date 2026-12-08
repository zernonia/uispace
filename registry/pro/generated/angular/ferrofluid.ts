// Generated from registry/pro/ferrofluid/ferrofluid.spec.mjs: edit the spec, then run `pnpm generate`.
// A glossy drop of magnetic fluid growing spikes toward the pointer; holding pulls harder.
// Content: children of <uv-ferrofluid>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createFerrofluid } from '@uiverse/pro/ferrofluid'

@Component({
  selector: 'uv-ferrofluid',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="ferrofluid">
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
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="ferrofluid"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
