// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// The sidebar as parts: holds the current page, the open sub-menus and the collapse, and reports `valueChange` and `collapsedChange`. Write the groups and items out inside a Nav.
// Content: children of <us-sidebar-root>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createSidebar, type SidebarGroup } from '@uispace/core/sidebar'

@Component({
  selector: 'us-sidebar-root',
  host: { style: 'display: contents' },
  template: `
    <aside data-slot="sidebar" data-us [attr.data-collapsed]="state().collapsed ? '' : undefined" [attr.data-narrow]="state().narrow" [attr.class]="hostClass()">
      <ng-content>

      </ng-content>
    </aside>
  `,
})
export class SidebarRoot {
  readonly groups = input<SidebarGroup[]>()
  readonly value = input<string>()
  readonly collapsed = input<boolean>()
  readonly collapseBelow = input<number>()
  readonly valueChange = output<{ value: string }>()
  readonly collapsedChange = output<{ collapsed: boolean }>()
  /** The class on <us-sidebar-root>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  /** Shared with the parts inside. */
  readonly controller = createSidebar({
    groups: undefined,
    value: undefined,
    collapsed: undefined,
    collapseBelow: undefined,
    onValueChange: (event) => this.valueChange.emit(event),
    onCollapsedChange: (event) => this.collapsedChange.emit(event),
  })
  readonly state = signal(this.controller.getState())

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
