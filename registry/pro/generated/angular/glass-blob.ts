// Generated from registry/pro/glass-blob/glass-blob.spec.mjs: edit the spec, then run `pnpm generate`.
// A liquid glass blob in iridescent colours; it swells toward the pointer and churns while held.
// Content: children of <uv-glass-blob>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createGlassBlob } from '@uiverse/pro/glass-blob'

@Component({
  selector: 'uv-glass-blob',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="glass-blob">
      <canvas data-slot="glass-blob-canvas" aria-hidden="true"></canvas>
      <div data-slot="glass-blob-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class GlassBlob {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  protected readonly controller = createGlassBlob({
    colors: undefined,
    speed: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColors(this.colors()))
    effect(() => this.controller.setSpeed(this.speed()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="glass-blob"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
