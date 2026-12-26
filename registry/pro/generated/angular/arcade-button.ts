// Generated from registry/pro/arcade-button/arcade-button.spec.mjs: edit the spec, then run `pnpm generate`.
// A big glossy arcade button in a metal bezel that lifts toward the pointer, sinks on a click and sends a ring of light across the floor.
// Content: children of <us-arcade-button>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createArcadeButton } from '@uispace/pro/arcade-button'

@Component({
  selector: 'us-arcade-button',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="arcade-button" data-us [attr.class]="hostClass()">
      <canvas data-slot="arcade-button-canvas" aria-hidden="true"></canvas>
      <div data-slot="arcade-button-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class ArcadeButton {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  /** The class on <us-arcade-button>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createArcadeButton({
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
      const el = host.querySelector<HTMLElement>('[data-slot="arcade-button"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'arcade-button', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
