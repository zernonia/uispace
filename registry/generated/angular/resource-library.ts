// Generated from registry/resource-library/resource-library.spec.mjs: edit the spec, then run `pnpm generate`.
// Guides, videos and templates under tabs with a sliding indicator; switching tabs lets the cards go and the new ones rise in.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createResourceLibrary, type Resource } from '@uispace/core/blocks/resource-library'

import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from '@ui-sdk/angular/tabs'

@Component({
  selector: 'us-resource-library',
  imports: [Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="resource-library" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      <header data-slot="block-head">
        <h2>{{ state().heading }}</h2>
        <p>{{ state().subheading }}</p>
      </header>
      <div uiTabs [value]="state().tabPick" data-part="resource-library-root" (valueChange)="controller.tab($any($event))">
        <div uiTabsList data-part="resource-library-tabs" aria-label="Kind" [style.--n]="state().count">
          @for (t of state().tabs; track t.id) {
            <button uiTabsTab [value]="t.id">{{ t.label }}</button>
          }
          <span uiTabsIndicator></span>
        </div>
        <div uiTabsPanel [value]="state().tabPick" data-part="resource-library-panel">
          <ul data-slot="resource-library-grid">
            @for (r of state().cards; track r.key) {
              <li data-slot="resource-library-card" [attr.data-kind]="r.kindId" [style.--hue]="r.hue" [style.--i]="r.i">
                <div data-slot="resource-library-art" aria-hidden="true">
                  @if (r.image) {
                    <img data-slot="resource-library-image" alt draggable="false" decoding="async" [attr.src]="r.image" />
                  }
                  <i></i>
                </div>
                <small>{{ r.kind }} · {{ r.meta }}</small>
                <h3>
                  <button type="button" (click)="controller.open(r.id)">{{ r.title }}</button>
                </h3>
                <p>{{ r.text }}</p>
              </li>
            }
          </ul>
        </div>
      </div>
    </section>
  `,
})
export class ResourceLibrary {
  readonly heading = input.required<string>()
  readonly subheading = input<string>()
  readonly resources = input.required<Resource[]>()
  readonly open = output<{ id: string }>()
  /** The class on <us-resource-library>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createResourceLibrary({
    heading: undefined as unknown as string,
    subheading: undefined,
    resources: [] as Resource[],
    onOpen: (event) => this.open.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setResources(this.resources()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="resource-library"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'resource-library', controller: this.controller, agent: {'actions':{'tab':'Switch the kind of resource: pass the tab id.','open':'Open a resource: pass its id.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
