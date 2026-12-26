// Generated from registry/pro/hologram-card/hologram-card.spec.mjs: edit the spec, then run `pnpm generate`.
// A floating holographic card with foil, scanlines and glitches; it tilts toward the pointer.
// Content: children of <us-hologram-card>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createHologramCard } from '@uispace/pro/hologram-card'

@Component({
  selector: 'us-hologram-card',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="hologram-card" data-us [attr.class]="hostClass()">
      <canvas data-slot="hologram-card-canvas" aria-hidden="true"></canvas>
      <div data-slot="hologram-card-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class HologramCard {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  /** The class on <us-hologram-card>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createHologramCard({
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
      const el = host.querySelector<HTMLElement>('[data-slot="hologram-card"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'hologram-card', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
