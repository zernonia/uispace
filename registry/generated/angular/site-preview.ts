// Generated from registry/site-preview/site-preview.spec.mjs: edit the spec, then run `pnpm generate`.
// A site preview: browser tabs over a page; picking a tab shows that page.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createSitePreview, type PreviewPage } from '@uispace/core/blocks/site-preview'
import { BrowserTabs } from './browser-tabs'

@Component({
  selector: 'us-site-preview',
  imports: [BrowserTabs],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="site-preview" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="site-preview-window">
        <us-browser-tabs [tabs]="state().tabs" (select)="controller.open($event.id)"></us-browser-tabs>
        <div data-slot="site-preview-page" aria-live="polite" [style.--hue]="state().hue">
          @if (state().image) {
            <img alt decoding="async" [attr.src]="state().image" />
          }
          <div><h3>{{ state().title }}</h3><p>{{ state().text }}</p></div>
        </div>
      </div>
    </section>
  `,
})
export class SitePreview {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly pages = input.required<PreviewPage[]>()
  readonly open = output<{ id: string }>()
  /** The class on <us-site-preview>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createSitePreview({
    heading: undefined,
    subheading: undefined,
    pages: [] as PreviewPage[],
    onOpen: (event) => this.open.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setPages(this.pages()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="site-preview"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'site-preview', controller: this.controller, agent: {'actions':{'open':'Show a page: pass the tab id.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
