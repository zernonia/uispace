// Generated from registry/pro/cloth-flag/cloth-flag.spec.mjs: edit the spec, then run `pnpm generate`.
// A silk banner pinned to its pole, rippling in a wind the pointer sets; holding down gusts.
// Content: children of <uv-cloth-flag>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createClothFlag } from '@uiverse/pro/cloth-flag'

@Component({
  selector: 'uv-cloth-flag',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="cloth-flag">
      <canvas data-slot="cloth-flag-canvas" aria-hidden="true"></canvas>
      <div data-slot="cloth-flag-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class ClothFlag {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  protected readonly controller = createClothFlag({
    colors: undefined,
    speed: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColors(this.colors()))
    effect(() => this.controller.setSpeed(this.speed()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="cloth-flag"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
