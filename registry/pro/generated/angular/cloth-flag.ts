// Generated from registry/pro/cloth-flag/cloth-flag.spec.mjs: edit the spec, then run `pnpm generate`.
// A silk banner pinned to its pole, rippling in a wind the pointer sets; holding down gusts.
// Content: children of <us-cloth-flag>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createClothFlag } from '@uispace/pro/cloth-flag'

@Component({
  selector: 'us-cloth-flag',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="cloth-flag" data-us [attr.class]="hostClass()">
      <canvas data-slot="cloth-flag-canvas" aria-hidden="true"></canvas>
      <div data-slot="cloth-flag-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class ClothFlag {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  /** The class on <us-cloth-flag>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createClothFlag({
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
      const el = host.querySelector<HTMLElement>('[data-slot="cloth-flag"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'cloth-flag', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
