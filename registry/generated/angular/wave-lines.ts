// Generated from registry/wave-lines/wave-lines.spec.mjs: edit the spec, then run `pnpm generate`.
// Rows of fine lines that undulate and bunch up around the pointer.
// Content: children of <us-wave-lines>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createWaveLines } from '@uispace/scenes/wave-lines'

@Component({
  selector: 'us-wave-lines',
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
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="wave-lines"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'wave-lines', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
