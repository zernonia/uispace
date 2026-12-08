// Generated from registry/pro/ocean/ocean.spec.mjs: edit the spec, then run `pnpm generate`.
// Open water at dusk with long swells and foam under a low sun; the pointer moves the sun, holding whips up the sea.
// Content: children of <uv-ocean>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createOcean } from '@uiverse/pro/ocean'

@Component({
  selector: 'uv-ocean',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="ocean">
      <canvas data-slot="ocean-canvas" aria-hidden="true"></canvas>
      <div data-slot="ocean-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class Ocean {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  protected readonly controller = createOcean({
    colors: undefined,
    speed: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColors(this.colors()))
    effect(() => this.controller.setSpeed(this.speed()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="ocean"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
