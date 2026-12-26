// Generated from registry/pro/coin-flip/coin-flip.spec.mjs: edit the spec, then run `pnpm generate`.
// A heavy gold coin spinning on its edge on a dark table; a click tosses it high and it tumbles, lands and settles.
// Content: children of <us-coin-flip>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createCoinFlip } from '@uispace/pro/coin-flip'

@Component({
  selector: 'us-coin-flip',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="coin-flip" data-us [attr.class]="hostClass()">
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

  /** The class on <us-coin-flip>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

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
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="coin-flip"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'coin-flip', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
