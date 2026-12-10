// Generated from registry/announcement/announcement.spec.mjs: edit the spec, then run `pnpm generate`.
// A pill that links to news ("New · Page templates are here →"), with a light running across it.
// Slot "tag": an element with slot="tag"
// Content: children of <uv-announcement>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createAnnouncement } from '@uiverse/core/announcement'

@Component({
  selector: 'uv-announcement',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <a data-slot="announcement" [attr.href]="state().href ?? '#'">
      <span data-slot="announcement-tag">
        <ng-content select="[slot=tag]">

        </ng-content>
      </span>
      <span data-slot="announcement-title">
        <ng-content>

        </ng-content>
      </span>
      <span data-slot="announcement-arrow" aria-hidden="true">→</span>
    </a>
  `,
})
export class Announcement {
  readonly href = input<string>()

  protected readonly controller = createAnnouncement({
    href: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHref(this.href()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="announcement"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
