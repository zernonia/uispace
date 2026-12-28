// Generated from registry/docs-navigator/docs-navigator.spec.mjs: edit the spec, then run `pnpm generate`.
// Docs: the sidebar picks a page; the breadcrumb, title, text and last updated follow.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createDocsNavigator, type DocPage, type SidebarGroup } from '@uispace/core/blocks/docs-navigator'
import { Sidebar } from './sidebar'
import { Breadcrumb } from './breadcrumb'
import { RelativeTime } from './relative-time'

@Component({
  selector: 'us-docs-navigator',
  imports: [Sidebar, Breadcrumb, RelativeTime],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="docs-navigator" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="docs-navigator-grid">
        <us-sidebar collapse="none" [groups]="state().groups" [value]="state().value" (valueChange)="controller.go($event.value)"></us-sidebar>
        <article data-slot="docs-navigator-page" aria-live="polite">
          <us-breadcrumb [items]="state().crumbs"></us-breadcrumb>
          <h3>{{ state().title }}</h3>
          @for (t of state().text; track t.id) {
            <p>{{ t.t }}</p>
          }
          <small>
            Updated 
            <us-relative-time [date]="state().updated"></us-relative-time>
          </small>
        </article>
      </div>
    </section>
  `,
})
export class DocsNavigator {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly groups = input.required<SidebarGroup[]>()
  readonly pages = input.required<DocPage[]>()
  readonly page = input<string>()
  readonly navigate = output<{ id: string }>()
  /** The class on <us-docs-navigator>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createDocsNavigator({
    heading: undefined,
    subheading: undefined,
    groups: [] as SidebarGroup[],
    pages: [] as DocPage[],
    page: undefined,
    onNavigate: (event) => this.navigate.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setGroups(this.groups()))
    effect(() => this.controller.setPages(this.pages()))
    effect(() => this.controller.setPage(this.page()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="docs-navigator"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'docs-navigator', controller: this.controller, agent: {'actions':{'go':'Open a docs page: pass its id.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
