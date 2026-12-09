// Generated from registry/pro/lanterns/lanterns.spec.mjs: edit the spec, then run `pnpm generate`.
// Paper sky lanterns rising through the night over a dark hill; they drift with the pointer’s breeze and a click lets more go.
// Content: children of <uv-lanterns>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createLanterns } from '@uiverse/pro/lanterns'

@Component({
  selector: 'uv-lanterns',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="lanterns">
      <canvas data-slot="lanterns-canvas" aria-hidden="true"></canvas>
      <div data-slot="lanterns-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class Lanterns {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  protected readonly controller = createLanterns({
    colors: undefined,
    speed: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColors(this.colors()))
    effect(() => this.controller.setSpeed(this.speed()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="lanterns"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
