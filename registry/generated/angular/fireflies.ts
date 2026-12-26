// Generated from registry/fireflies/fireflies.spec.mjs: edit the spec, then run `pnpm generate`.
// Soft lights drifting and blinking in the dark; they swarm around the pointer and flare while held.
// Content: children of <us-fireflies>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createFireflies } from '@uispace/scenes/fireflies'

@Component({
  selector: 'us-fireflies',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="fireflies" data-us [attr.class]="hostClass()">
      <canvas data-slot="fireflies-canvas" aria-hidden="true"></canvas>
      <div data-slot="fireflies-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class Fireflies {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  /** The class on <us-fireflies>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createFireflies({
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
      const el = host.querySelector<HTMLElement>('[data-slot="fireflies"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'fireflies', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
