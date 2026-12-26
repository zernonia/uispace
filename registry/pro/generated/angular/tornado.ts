// Generated from registry/pro/tornado/tornado.spec.mjs: edit the spec, then run `pnpm generate`.
// Thousands of specks spiralling up a twisting funnel whose foot follows the pointer; holding spins it into a storm.
// Content: children of <us-tornado>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createTornado } from '@uispace/pro/tornado'

@Component({
  selector: 'us-tornado',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="tornado" data-us [attr.class]="hostClass()">
      <canvas data-slot="tornado-canvas" aria-hidden="true"></canvas>
      <div data-slot="tornado-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class Tornado {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  /** The class on <us-tornado>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createTornado({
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
      const el = host.querySelector<HTMLElement>('[data-slot="tornado"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'tornado', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
