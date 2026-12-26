// Generated from registry/pro/orb/orb.spec.mjs: edit the spec, then run `pnpm generate`.
// A glossy, slowly churning sphere that turns to face the pointer.
// Content: children of <us-orb>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createOrb } from '@uispace/pro/orb'

@Component({
  selector: 'us-orb',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="orb" data-us [attr.class]="hostClass()">
      <canvas data-slot="orb-canvas" aria-hidden="true"></canvas>
      <div data-slot="orb-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class Orb {
  readonly color = input<string>()

  /** The class on <us-orb>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createOrb({
    color: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColor(this.color()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="orb"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'orb', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
