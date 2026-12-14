// Generated from registry/shine-border/shine-border.spec.mjs: edit the spec, then run `pnpm generate`.
// A light that runs around the border of whatever is inside.
// Content: children of <us-shine-border>
import { afterNextRender, Component, DestroyRef, ElementRef, inject, signal } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createShineBorder } from '@uispace/core/shine-border'

@Component({
  selector: 'us-shine-border',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="shine-border">
      <div data-slot="shine-border-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class ShineBorder {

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
