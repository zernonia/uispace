// Generated from registry/pro/sakura/sakura.spec.mjs: edit the spec, then run `pnpm generate`.
// Cherry blossom petals tumbling down through soft light; the pointer’s breeze blows them aside and a click sends a gust.
// Content: children of <uv-sakura>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createSakura } from '@uiverse/pro/sakura'

@Component({
  selector: 'uv-sakura',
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
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="sakura"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
