// Generated from registry/pro/flames/flames.spec.mjs: edit the spec, then run `pnpm generate`.
// A fire licking up from the bottom edge to a white-hot core; it leans toward the pointer, holding stokes it.
// Content: children of <us-flames>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createFlames } from '@uispace/pro/flames'

@Component({
  selector: 'us-flames',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="flames">
      <canvas data-slot="flames-canvas" aria-hidden="true"></canvas>
      <div data-slot="flames-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class Flames {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  protected readonly controller = createFlames({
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
      const el = host.querySelector<HTMLElement>('[data-slot="flames"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'flames', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
