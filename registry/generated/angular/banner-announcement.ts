// Generated from registry/banner-announcement/banner-announcement.spec.mjs: edit the spec, then run `pnpm generate`.
// An announcement bar for the top of a page: a tag with a sheen, a line and a link; closing it folds the bar away.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createBannerAnnouncement } from '@uispace/core/blocks/banner-announcement'

@Component({
  selector: 'us-banner-announcement',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="banner-announcement" data-block aria-label="Announcement" data-us [attr.data-closing]="state().closing ? '' : undefined" [attr.data-closed]="state().closed ? '' : undefined" [attr.class]="hostClass()">
      @if (!state().closed) {
        <div data-slot="banner-announcement-fold">
          <div data-slot="banner-announcement-bar">
            @if (state().tag) {
              <span data-slot="banner-announcement-tag">{{ state().tag }}</span>
            }
            <p>{{ state().text }}</p>
            @if (state().link) {
              <button type="button" data-slot="banner-announcement-link" (click)="controller.act()">{{ state().link }}<span aria-hidden="true"> →</span></button>
            }
            @if (!state().persistent) {
              <button type="button" data-slot="banner-announcement-close" aria-label="Dismiss announcement" (click)="controller.dismiss()">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"></path></svg>
              </button>
            }
          </div>
        </div>
      }
      @if (state().closed) {
        <p data-slot="banner-announcement-gone" role="status">
          Announcement dismissed. 
          <button type="button" (click)="controller.show()">Show it again</button>
        </p>
      }
    </section>
  `,
})
export class BannerAnnouncement {
  readonly tag = input<string>()
  readonly text = input.required<string>()
  readonly link = input<string>()
  readonly persistent = input<boolean>()
  readonly action = output<{ link: string }>()
  readonly dismiss = output<{ text: string }>()
  /** The class on <us-banner-announcement>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createBannerAnnouncement({
    tag: undefined,
    text: undefined as unknown as string,
    link: undefined,
    persistent: undefined,
    onAction: (event) => this.action.emit(event),
    onDismiss: (event) => this.dismiss.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setTag(this.tag()))
    effect(() => this.controller.setText(this.text()))
    effect(() => this.controller.setLink(this.link()))
    effect(() => this.controller.setPersistent(this.persistent()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="banner-announcement"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'banner-announcement', controller: this.controller, agent: {'actions':{'act':'Follow the banner’s link.','dismiss':'Close the banner.','show':'Bring a closed banner back.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
