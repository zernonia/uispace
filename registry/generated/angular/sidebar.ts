// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// App navigation in labelled groups, with nested items that unfold, an active pill that glides to the current page, and a collapse to icons.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createSidebar, type SidebarGroup } from '@uispace/core/sidebar'

@Component({
  selector: 'us-sidebar',
  host: { style: 'display: contents' },
  template: `
    <aside data-slot="sidebar" data-us [attr.data-collapsed]="state().collapsed ? '' : undefined" [attr.data-narrow]="state().narrow" [attr.class]="hostClass()">
      <div data-slot="sidebar-head">
        <span data-slot="sidebar-brand"><i aria-hidden="true"></i><b>Northwind</b></span>
        <button type="button" data-slot="sidebar-toggle" [attr.aria-label]="state().toggleLabel" [attr.aria-expanded]="state().expanded ? 'true' : 'false'" (click)="controller.toggle()"></button>
      </div>
      <nav data-slot="sidebar-nav" aria-label="Main">
        <span data-slot="sidebar-pill" aria-hidden="true"></span>
        @for (group of state().groups; track group.id) {
          <div data-slot="sidebar-group">
            <p data-slot="sidebar-label">{{ group.label }}</p>
            <ul>
              @for (row of group.rows; track row.id) {
                <li data-slot="sidebar-item" [attr.data-open]="row.open ? '' : undefined">
                  <button type="button" data-slot="sidebar-link" [attr.title]="row.label" [attr.aria-current]="row.active &amp;&amp; !row.hasChildren ? 'page' : undefined" [attr.aria-expanded]="row.hasChildren ? (row.open ? 'true' : 'false') : undefined" [attr.data-active]="row.active ? '' : undefined" (click)="controller.select(row.id)">
                    <span data-slot="sidebar-icon" aria-hidden="true">{{ row.icon }}</span>
                    <span data-slot="sidebar-text">{{ row.label }}</span>
                    @if (row.badge) {
                      <span data-slot="sidebar-badge">{{ row.badge }}</span>
                    }
                    @if (row.hasChildren) {
                      <span data-slot="sidebar-caret" aria-hidden="true"></span>
                    }
                  </button>
                  @if (row.hasChildren) {
                    <div data-slot="sidebar-sub">
                      <ul>
                        @for (child of row.children; track child.id) {
                          <li>
                            <button type="button" data-slot="sidebar-sublink" [attr.aria-current]="child.active ? 'page' : undefined" [attr.tabindex]="row.open ? 0 : -1" (click)="controller.select(child.id)">{{ child.label }}</button>
                          </li>
                        }
                      </ul>
                    </div>
                  }
                </li>
              }
            </ul>
          </div>
        }
      </nav>
    </aside>
  `,
})
export class Sidebar {
  readonly groups = input<SidebarGroup[]>()
  readonly value = input<string>()
  readonly collapsed = input<boolean>()
  readonly collapseBelow = input<number>()
  readonly valueChange = output<{ value: string }>()
  readonly collapsedChange = output<{ collapsed: boolean }>()
  /** The class on <us-sidebar>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createSidebar({
    groups: undefined,
    value: undefined,
    collapsed: undefined,
    collapseBelow: undefined,
    onValueChange: (event) => this.valueChange.emit(event),
    onCollapsedChange: (event) => this.collapsedChange.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setGroups(this.groups()))
    effect(() => this.controller.setValue(this.value()))
    effect(() => this.controller.setCollapsed(this.collapsed()))
    effect(() => this.controller.setCollapseBelow(this.collapseBelow()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="sidebar"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'sidebar', controller: this.controller, agent: {'actions':{'select':'Go to a page: pass the item id.','expand':'Open or close a sub-menu: pass its id.','toggle':'Collapse the sidebar to icons, or expand it.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
