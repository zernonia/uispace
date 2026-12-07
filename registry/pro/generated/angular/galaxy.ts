// Generated from registry/pro/galaxy/galaxy.spec.mjs: edit the spec, then run `pnpm generate`.
// A spiral galaxy of glowing stars, inner ones orbiting faster; the pointer tilts the disc.
// Content: children of <uv-galaxy>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createGalaxy } from '@uiverse/pro/galaxy'

@Component({
  selector: 'uv-galaxy',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="galaxy">
      <canvas data-slot="galaxy-canvas" aria-hidden="true"></canvas>
      <div data-slot="galaxy-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class Galaxy {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  protected readonly controller = createGalaxy({
    colors: undefined,
    speed: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColors(this.colors()))
    effect(() => this.controller.setSpeed(this.speed()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="galaxy"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
