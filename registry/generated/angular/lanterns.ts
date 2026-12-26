// Generated from registry/lanterns/lanterns.spec.mjs: edit the spec, then run `pnpm generate`.
// Paper sky lanterns rising through the night over a dark hill; they drift with the pointer’s breeze and a click lets more go.
// Content: children of <us-lanterns>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createLanterns } from '@uispace/scenes/lanterns'

@Component({
  selector: 'us-lanterns',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="lanterns" data-us [attr.class]="hostClass()">
      <canvas data-slot="lanterns-canvas" aria-hidden="true"></canvas>
      <div data-slot="lanterns-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class Lanterns {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  /** The class on <us-lanterns>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createLanterns({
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
      const el = host.querySelector<HTMLElement>('[data-slot="lanterns"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'lanterns', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
