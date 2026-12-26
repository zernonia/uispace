// Generated from registry/pro/lighthouse/lighthouse.spec.mjs: edit the spec, then run `pnpm generate`.
// A striped lighthouse on a rock at night, its beam sweeping through sea spray over a rolling sea; the pointer turns the view and a click flashes the lamp.
// Content: children of <us-lighthouse>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createLighthouse } from '@uispace/pro/lighthouse'

@Component({
  selector: 'us-lighthouse',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="lighthouse" data-us [attr.class]="hostClass()">
      <canvas data-slot="lighthouse-canvas" aria-hidden="true"></canvas>
      <div data-slot="lighthouse-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class Lighthouse {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  /** The class on <us-lighthouse>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createLighthouse({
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
      const el = host.querySelector<HTMLElement>('[data-slot="lighthouse"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'lighthouse', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
