// Generated from registry/aurora/aurora.spec.mjs: edit the spec, then run `pnpm generate`.
// A WebGL background of slow, folded colour curtains that lean toward the pointer. Content sits on top.
// Content: children of <us-aurora>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createAurora } from '@uispace/scenes/aurora'

@Component({
  selector: 'us-aurora',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="aurora" data-us [attr.class]="hostClass()">
      <canvas data-slot="aurora-canvas" aria-hidden="true"></canvas>
      <div data-slot="aurora-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class Aurora {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  /** The class on <us-aurora>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createAurora({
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
      const el = host.querySelector<HTMLElement>('[data-slot="aurora"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'aurora', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
