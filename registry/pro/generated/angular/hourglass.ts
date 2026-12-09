// Generated from registry/pro/hourglass/hourglass.spec.mjs: edit the spec, then run `pnpm generate`.
// Sand pouring in a thin stream from one bulb to the other as a pile grows below; a click flips the glass with a spin.
// Content: children of <uv-hourglass>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createHourglass } from '@uiverse/pro/hourglass'

@Component({
  selector: 'uv-hourglass',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="hourglass">
      <canvas data-slot="hourglass-canvas" aria-hidden="true"></canvas>
      <div data-slot="hourglass-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class Hourglass {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  protected readonly controller = createHourglass({
    colors: undefined,
    speed: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColors(this.colors()))
    effect(() => this.controller.setSpeed(this.speed()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="hourglass"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
