// Generated from registry/sakura/sakura.spec.mjs: edit the spec, then run `pnpm generate`.
// Cherry blossom petals tumbling down through soft light; the pointer’s breeze blows them aside and a click sends a gust.
// Content: children of <us-sakura>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createSakura } from '@uispace/scenes/sakura'

@Component({
  selector: 'us-sakura',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="sakura">
      <canvas data-slot="sakura-canvas" aria-hidden="true"></canvas>
      <div data-slot="sakura-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class Sakura {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  protected readonly controller = createSakura({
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
      const el = host.querySelector<HTMLElement>('[data-slot="sakura"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'sakura', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
