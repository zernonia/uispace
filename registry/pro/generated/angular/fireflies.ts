// Generated from registry/pro/fireflies/fireflies.spec.mjs: edit the spec, then run `pnpm generate`.
// Soft lights drifting and blinking in the dark; they swarm around the pointer and flare while held.
// Content: children of <uv-fireflies>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createFireflies } from '@uiverse/pro/fireflies'

@Component({
  selector: 'uv-fireflies',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="fireflies">
      <canvas data-slot="fireflies-canvas" aria-hidden="true"></canvas>
      <div data-slot="fireflies-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class Fireflies {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  protected readonly controller = createFireflies({
    colors: undefined,
    speed: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColors(this.colors()))
    effect(() => this.controller.setSpeed(this.speed()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="fireflies"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
