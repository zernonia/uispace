// Generated from registry/pro/glass-blob/glass-blob.spec.mjs: edit the spec, then run `pnpm generate`.
// A liquid glass blob in iridescent colours; it swells toward the pointer and churns while held.
// Content: children of <us-glass-blob>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createGlassBlob } from '@uispace/pro/glass-blob'

@Component({
  selector: 'us-glass-blob',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="glass-blob" data-us [attr.class]="hostClass()">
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

  /** The class on <us-glass-blob>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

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
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="glass-blob"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'glass-blob', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
