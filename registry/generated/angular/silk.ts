// Generated from registry/silk/silk.spec.mjs: edit the spec, then run `pnpm generate`.
// A sheet of silk rippling in slow folds with a sliding sheen; the pointer dents it, holding sends a wave.
// Content: children of <us-silk>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createSilk } from '@uispace/scenes/silk'

@Component({
  selector: 'us-silk',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="silk" data-us [attr.class]="hostClass()">
      <canvas data-slot="silk-canvas" aria-hidden="true"></canvas>
      <div data-slot="silk-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class Silk {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  /** The class on <us-silk>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createSilk({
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
      const el = host.querySelector<HTMLElement>('[data-slot="silk"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'silk', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
