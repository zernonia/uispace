// Generated from registry/pro/neon-rings/neon-rings.spec.mjs: edit the spec, then run `pnpm generate`.
// Glowing rings receding like a tunnel of light; the tunnel bends toward the pointer and a click sends a pulse down it.
// Content: children of <us-neon-rings>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createNeonRings } from '@uispace/pro/neon-rings'

@Component({
  selector: 'us-neon-rings',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="neon-rings" data-us [attr.class]="hostClass()">
      <canvas data-slot="neon-rings-canvas" aria-hidden="true"></canvas>
      <div data-slot="neon-rings-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class NeonRings {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  /** The class on <us-neon-rings>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createNeonRings({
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
      const el = host.querySelector<HTMLElement>('[data-slot="neon-rings"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'neon-rings', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
