// Generated from registry/pro/gel-button/gel-button.spec.mjs: edit the spec, then run `pnpm generate`.
// A glossy pill of coloured gel with light swirling inside, swelling toward the pointer and squashing when pressed.
// Content: children of <us-gel-button>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createGelButton } from '@uispace/pro/gel-button'

@Component({
  selector: 'us-gel-button',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="gel-button" data-us [attr.class]="hostClass()">
      <canvas data-slot="gel-button-canvas" aria-hidden="true"></canvas>
      <div data-slot="gel-button-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class GelButton {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  /** The class on <us-gel-button>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createGelButton({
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
      const el = host.querySelector<HTMLElement>('[data-slot="gel-button"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'gel-button', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
