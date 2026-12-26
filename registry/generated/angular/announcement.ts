// Generated from registry/announcement/announcement.spec.mjs: edit the spec, then run `pnpm generate`.
// A pill that links to news ("New · Page templates are here →"), with a light running across it.
// Slot "tag": an element with slot="tag"
// Content: children of <us-announcement>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createAnnouncement } from '@uispace/core/announcement'

@Component({
  selector: 'us-announcement',
  host: { style: 'display: contents' },
  template: `
    <a data-slot="announcement" data-us [attr.href]="state().href ?? '#'" [attr.class]="hostClass()">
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

  /** The class on <us-announcement>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createAnnouncement({
    href: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHref(this.href()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="announcement"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'announcement', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
