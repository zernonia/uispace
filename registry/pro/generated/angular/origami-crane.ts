// Generated from registry/pro/origami-crane/origami-crane.spec.mjs: edit the spec, then run `pnpm generate`.
// A folded paper crane gliding in slow circles against a paper sky; the pointer tilts its flight and holding makes it climb.
// Content: children of <uv-origami-crane>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createOrigamiCrane } from '@uiverse/pro/origami-crane'

@Component({
  selector: 'uv-origami-crane',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="origami-crane">
      <canvas data-slot="origami-crane-canvas" aria-hidden="true"></canvas>
      <div data-slot="origami-crane-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class OrigamiCrane {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  protected readonly controller = createOrigamiCrane({
    colors: undefined,
    speed: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColors(this.colors()))
    effect(() => this.controller.setSpeed(this.speed()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="origami-crane"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
