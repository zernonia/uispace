// Generated from registry/pro/lava-lamp/lava-lamp.spec.mjs: edit the spec, then run `pnpm generate`.
// A retro lava lamp whose glowing wax rises, stretches and sinks inside the glass; the pointer warms it and a click sends up a big blob.
// Content: children of <uv-lava-lamp>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createLavaLamp } from '@uiverse/pro/lava-lamp'

@Component({
  selector: 'uv-lava-lamp',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="lava-lamp">
      <canvas data-slot="lava-lamp-canvas" aria-hidden="true"></canvas>
      <div data-slot="lava-lamp-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class LavaLamp {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  protected readonly controller = createLavaLamp({
    colors: undefined,
    speed: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColors(this.colors()))
    effect(() => this.controller.setSpeed(this.speed()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="lava-lamp"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
