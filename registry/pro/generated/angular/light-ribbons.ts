// Generated from registry/pro/light-ribbons/light-ribbons.spec.mjs: edit the spec, then run `pnpm generate`.
// Silky ribbons of light weaving and twisting; they bend toward the pointer and dance while held.
// Content: children of <uv-light-ribbons>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createLightRibbons } from '@uiverse/pro/light-ribbons'

@Component({
  selector: 'uv-light-ribbons',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="light-ribbons">
      <canvas data-slot="light-ribbons-canvas" aria-hidden="true"></canvas>
      <div data-slot="light-ribbons-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class LightRibbons {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  protected readonly controller = createLightRibbons({
    colors: undefined,
    speed: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColors(this.colors()))
    effect(() => this.controller.setSpeed(this.speed()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="light-ribbons"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
