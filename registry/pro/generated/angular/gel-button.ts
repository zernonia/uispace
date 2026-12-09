// Generated from registry/pro/gel-button/gel-button.spec.mjs: edit the spec, then run `pnpm generate`.
// A glossy pill of coloured gel with light swirling inside, swelling toward the pointer and squashing when pressed.
// Content: children of <uv-gel-button>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createGelButton } from '@uiverse/pro/gel-button'

@Component({
  selector: 'uv-gel-button',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="gel-button">
      <canvas data-slot="gel-button-canvas" aria-hidden="true"></canvas>
      <div data-slot="gel-button-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class GelButton {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  protected readonly controller = createGelButton({
    colors: undefined,
    speed: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColors(this.colors()))
    effect(() => this.controller.setSpeed(this.speed()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="gel-button"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
