// Generated from registry/pro/hologram-card/hologram-card.spec.mjs: edit the spec, then run `pnpm generate`.
// A floating holographic card with foil, scanlines and glitches; it tilts toward the pointer.
// Content: children of <uv-hologram-card>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createHologramCard } from '@uiverse/pro/hologram-card'

@Component({
  selector: 'uv-hologram-card',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="hologram-card">
      <canvas data-slot="hologram-card-canvas" aria-hidden="true"></canvas>
      <div data-slot="hologram-card-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class HologramCard {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  protected readonly controller = createHologramCard({
    colors: undefined,
    speed: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColors(this.colors()))
    effect(() => this.controller.setSpeed(this.speed()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="hologram-card"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
