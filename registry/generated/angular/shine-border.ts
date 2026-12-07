// Generated from registry/shine-border/shine-border.spec.mjs: edit the spec, then run `pnpm generate`.
// A light that runs around the border of whatever is inside.
// Content: children of <uv-shine-border>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createShineBorder } from '@uiverse/core/shine-border'

@Component({
  selector: 'uv-shine-border',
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

    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="shine-border"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
