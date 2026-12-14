// Generated from registry/pro/liquid-chrome/liquid-chrome.spec.mjs: edit the spec, then run `pnpm generate`.
// A molten chrome surface reflecting the theme colours; the pointer dents it, holding ripples it.
// Content: children of <us-liquid-chrome>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createLiquidChrome } from '@uispace/pro/liquid-chrome'

@Component({
  selector: 'us-liquid-chrome',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="liquid-chrome">
      <canvas data-slot="liquid-chrome-canvas" aria-hidden="true"></canvas>
      <div data-slot="liquid-chrome-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class LiquidChrome {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  protected readonly controller = createLiquidChrome({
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
      const el = host.querySelector<HTMLElement>('[data-slot="liquid-chrome"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'liquid-chrome', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
