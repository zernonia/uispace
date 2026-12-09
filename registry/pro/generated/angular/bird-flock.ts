// Generated from registry/pro/bird-flock/bird-flock.spec.mjs: edit the spec, then run `pnpm generate`.
// A murmuration of paper birds wheeling across a dusk sky; the flock chases the pointer and startles on a click.
// Content: children of <uv-bird-flock>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createBirdFlock } from '@uiverse/pro/bird-flock'

@Component({
  selector: 'uv-bird-flock',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="bird-flock">
      <canvas data-slot="bird-flock-canvas" aria-hidden="true"></canvas>
      <div data-slot="bird-flock-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class BirdFlock {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  protected readonly controller = createBirdFlock({
    colors: undefined,
    speed: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColors(this.colors()))
    effect(() => this.controller.setSpeed(this.speed()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="bird-flock"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
