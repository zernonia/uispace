// Generated from registry/pro/black-hole/black-hole.spec.mjs: edit the spec, then run `pnpm generate`.
// A black hole whose accretion disk bends over and under its shadow; the pointer tilts the view, holding feeds it.
// Content: children of <us-black-hole>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createBlackHole } from '@uispace/pro/black-hole'

@Component({
  selector: 'us-black-hole',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="black-hole" data-us [attr.class]="hostClass()">
      <canvas data-slot="black-hole-canvas" aria-hidden="true"></canvas>
      <div data-slot="black-hole-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class BlackHole {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  /** The class on <us-black-hole>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createBlackHole({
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
      const el = host.querySelector<HTMLElement>('[data-slot="black-hole"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'black-hole', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
