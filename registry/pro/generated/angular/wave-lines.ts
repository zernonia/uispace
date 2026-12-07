// Generated from registry/pro/wave-lines/wave-lines.spec.mjs: edit the spec, then run `pnpm generate`.
// Rows of fine lines that undulate and bunch up around the pointer.
// Content: children of <uv-wave-lines>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createWaveLines } from '@uiverse/pro/wave-lines'

@Component({
  selector: 'uv-wave-lines',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="wave-lines">
      <canvas data-slot="wave-lines-canvas" aria-hidden="true"></canvas>
      <div data-slot="wave-lines-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class WaveLines {
  readonly color = input<string>()

  protected readonly controller = createWaveLines({
    color: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColor(this.color()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="wave-lines"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
