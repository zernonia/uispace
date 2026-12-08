// Generated from registry/empty/empty.spec.mjs: edit the spec, then run `pnpm generate`.
// The state shown when there is nothing yet: an icon, a title, a line and actions.
// Slot "icon": an element with slot="icon"
// Slot "title": an element with slot="title"
// Content: children of <uv-empty>
// Slot "actions": an element with slot="actions"
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createEmpty } from '@uiverse/core/empty'

@Component({
  selector: 'uv-empty',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="empty">
      <div data-slot="empty-media" aria-hidden="true">
        <ng-content select="[slot=icon]">

        </ng-content>
      </div>
      <div data-slot="empty-title">
        <ng-content select="[slot=title]">

        </ng-content>
      </div>
      <div data-slot="empty-description">
        <ng-content>

        </ng-content>
      </div>
      <div data-slot="empty-actions">
        <ng-content select="[slot=actions]">

        </ng-content>
      </div>
    </div>
  `,
})
export class Empty {

  protected readonly controller = createEmpty({
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement

    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="empty"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
