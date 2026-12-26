// Generated from registry/pro/globe/globe.spec.mjs: edit the spec, then run `pnpm generate`.
// A WebGL globe of dots that turns on its own; drag to spin it and it keeps your spin before easing back.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createGlobe } from '@uispace/pro/globe'

@Component({
  selector: 'us-globe',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="globe" role="img" aria-label="A spinning globe" data-us [attr.class]="hostClass()">
      <canvas data-slot="globe-canvas" aria-hidden="true"></canvas>
    </div>
  `,
})
export class Globe {
  readonly color = input<string>()
  readonly speed = input<number>()

  /** The class on <us-globe>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createGlobe({
    color: undefined,
    speed: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColor(this.color()))
    effect(() => this.controller.setSpeed(this.speed()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="globe"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'globe', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
