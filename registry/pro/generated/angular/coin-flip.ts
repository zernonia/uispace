// Generated from registry/pro/coin-flip/coin-flip.spec.mjs: edit the spec, then run `pnpm generate`.
// A heavy gold coin spinning on its edge on a dark table; a click tosses it high and it tumbles, lands and settles.
// Content: children of <uv-coin-flip>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createCoinFlip } from '@uiverse/pro/coin-flip'

@Component({
  selector: 'uv-coin-flip',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="coin-flip">
      <canvas data-slot="coin-flip-canvas" aria-hidden="true"></canvas>
      <div data-slot="coin-flip-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class CoinFlip {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  protected readonly controller = createCoinFlip({
    colors: undefined,
    speed: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColors(this.colors()))
    effect(() => this.controller.setSpeed(this.speed()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="coin-flip"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
