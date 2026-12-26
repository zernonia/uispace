// Generated from registry/shine-border/shine-border.spec.mjs: edit the spec, then run `pnpm generate`.
// A light that runs around the border of whatever is inside.
// Content: children of <us-shine-border>
import { afterNextRender, Component, DestroyRef, ElementRef, inject, input, signal } from '@angular/core'
import { createShineBorder } from '@uispace/core/shine-border'

@Component({
  selector: 'us-shine-border',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="shine-border" data-us [attr.class]="hostClass()">
      <div data-slot="shine-border-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class ShineBorder {

  /** The class on <us-shine-border>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createShineBorder({
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement

    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="shine-border"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'shine-border', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
