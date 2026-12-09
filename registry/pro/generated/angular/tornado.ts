// Generated from registry/pro/tornado/tornado.spec.mjs: edit the spec, then run `pnpm generate`.
// Thousands of specks spiralling up a twisting funnel whose foot follows the pointer; holding spins it into a storm.
// Content: children of <uv-tornado>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createTornado } from '@uiverse/pro/tornado'

@Component({
  selector: 'uv-tornado',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="tornado">
      <canvas data-slot="tornado-canvas" aria-hidden="true"></canvas>
      <div data-slot="tornado-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class Tornado {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  protected readonly controller = createTornado({
    colors: undefined,
    speed: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColors(this.colors()))
    effect(() => this.controller.setSpeed(this.speed()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="tornado"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
