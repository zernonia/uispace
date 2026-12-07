// Generated from registry/pro/silk/silk.spec.mjs: edit the spec, then run `pnpm generate`.
// A sheet of silk rippling in slow folds with a sliding sheen; the pointer dents it, holding sends a wave.
// Content: children of <uv-silk>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createSilk } from '@uiverse/pro/silk'

@Component({
  selector: 'uv-silk',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="silk">
      <canvas data-slot="silk-canvas" aria-hidden="true"></canvas>
      <div data-slot="silk-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class Silk {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  protected readonly controller = createSilk({
    colors: undefined,
    speed: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColors(this.colors()))
    effect(() => this.controller.setSpeed(this.speed()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="silk"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
