// Generated from registry/wave-lines/wave-lines.spec.mjs: edit the spec, then run `pnpm generate`.
// Rows of fine lines that undulate and bunch up around the pointer.
// Content: children of <us-wave-lines>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createWaveLines } from '@uispace/scenes/wave-lines'

@Component({
  selector: 'us-wave-lines',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="wave-lines" data-us [attr.class]="hostClass()">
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

  /** The class on <us-wave-lines>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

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
