// Generated from registry/pro/neon-rings/neon-rings.spec.mjs: edit the spec, then run `pnpm generate`.
// Glowing rings receding like a tunnel of light; the tunnel bends toward the pointer and a click sends a pulse down it.
// Content: children of <uv-neon-rings>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createNeonRings } from '@uiverse/pro/neon-rings'

@Component({
  selector: 'uv-neon-rings',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="neon-rings">
      <canvas data-slot="neon-rings-canvas" aria-hidden="true"></canvas>
      <div data-slot="neon-rings-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class NeonRings {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  protected readonly controller = createNeonRings({
    colors: undefined,
    speed: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColors(this.colors()))
    effect(() => this.controller.setSpeed(this.speed()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="neon-rings"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
