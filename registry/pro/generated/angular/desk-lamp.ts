// Generated from registry/pro/desk-lamp/desk-lamp.spec.mjs: edit the spec, then run `pnpm generate`.
// An articulated desk lamp that turns its head to watch the pointer, casting a warm pool of light on the desk; a click switches it off and on.
// Content: children of <us-desk-lamp>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createDeskLamp } from '@uispace/pro/desk-lamp'

@Component({
  selector: 'us-desk-lamp',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="desk-lamp" data-us [attr.class]="hostClass()">
      <canvas data-slot="desk-lamp-canvas" aria-hidden="true"></canvas>
      <div data-slot="desk-lamp-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class DeskLamp {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  /** The class on <us-desk-lamp>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createDeskLamp({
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
      const el = host.querySelector<HTMLElement>('[data-slot="desk-lamp"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'desk-lamp', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
