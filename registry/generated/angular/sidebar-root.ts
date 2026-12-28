// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// The sidebar as parts: holds the current page, the open sub-menus, the collapse, the width and the filter, and reports what changes. Write the groups and items out inside a Nav.
// Content: children of <us-sidebar-root>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createSidebar, type SidebarGroup, type SidebarChoice, type SidebarUser, type SidebarVariant, type SidebarChange } from '@uispace/core/sidebar'

@Component({
  selector: 'us-sidebar-root',
  host: { style: 'display: contents' },
  template: `
    <aside data-slot="sidebar" data-us [attr.data-variant]="state().variant" [attr.data-side]="state().side" [attr.data-submenu]="state().submenu" [attr.data-collapsed]="state().collapsed ? '' : undefined" [attr.data-hidden]="state().hidden" [attr.data-narrow]="state().narrow" [attr.data-drawer]="state().drawer" [attr.class]="hostClass()">
      <ng-content>

      </ng-content>
      <span data-slot="sidebar-tip" aria-hidden="true"></span>
    </aside>
  `,
})
export class SidebarRoot {
  readonly groups = input<SidebarGroup[]>()
  readonly value = input<string>()
  readonly variant = input<SidebarVariant>()
  readonly side = input<'left' | 'right'>()
  readonly collapsed = input<boolean>()
  readonly collapse = input<'icons' | 'hidden' | 'none'>()
  readonly submenu = input<'unfold' | 'drill'>()
  readonly resizable = input<boolean>()
  readonly width = input<number>()
  readonly minWidth = input<number>()
  readonly maxWidth = input<number>()
  readonly shortcut = input<string>()
  readonly brand = input<string>()
  readonly logo = input<string>()
  readonly search = input<string>()
  readonly workspaces = input<SidebarChoice[]>()
  readonly workspace = input<string>()
  readonly user = input<SidebarUser>()
  readonly collapseBelow = input<number>()
  readonly phone = input<'bar' | 'drawer'>()
  readonly valueChange = output<SidebarChange>()
  readonly collapsedChange = output<{ collapsed: boolean }>()
  readonly widthChange = output<{ width: number }>()
  readonly workspaceChange = output<{ value: string }>()
  readonly action = output<{ value: string; from: 'item' | 'account' }>()
  /** The class on <us-sidebar-root>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  /** Shared with the parts inside. */
  readonly controller = createSidebar({
    groups: undefined,
    value: undefined,
    variant: undefined,
    side: undefined,
    collapsed: undefined,
    collapse: undefined,
    submenu: undefined,
    resizable: undefined,
    width: undefined,
    minWidth: undefined,
    maxWidth: undefined,
    shortcut: undefined,
    brand: undefined,
    logo: undefined,
    search: undefined,
    workspaces: undefined,
    workspace: undefined,
    user: undefined,
    collapseBelow: undefined,
    phone: undefined,
    onValueChange: (event) => this.valueChange.emit(event),
    onCollapsedChange: (event) => this.collapsedChange.emit(event),
    onWidthChange: (event) => this.widthChange.emit(event),
    onWorkspaceChange: (event) => this.workspaceChange.emit(event),
    onAction: (event) => this.action.emit(event),
  })
  readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setGroups(this.groups()))
    effect(() => this.controller.setValue(this.value()))
    effect(() => this.controller.setVariant(this.variant()))
    effect(() => this.controller.setSide(this.side()))
    effect(() => this.controller.setCollapsed(this.collapsed()))
    effect(() => this.controller.setCollapse(this.collapse()))
    effect(() => this.controller.setSubmenu(this.submenu()))
    effect(() => this.controller.setResizable(this.resizable()))
    effect(() => this.controller.setWidth(this.width()))
    effect(() => this.controller.setMinWidth(this.minWidth()))
    effect(() => this.controller.setMaxWidth(this.maxWidth()))
    effect(() => this.controller.setShortcut(this.shortcut()))
    effect(() => this.controller.setBrand(this.brand()))
    effect(() => this.controller.setLogo(this.logo()))
    effect(() => this.controller.setSearch(this.search()))
    effect(() => this.controller.setWorkspaces(this.workspaces()))
    effect(() => this.controller.setWorkspace(this.workspace()))
    effect(() => this.controller.setUser(this.user()))
    effect(() => this.controller.setCollapseBelow(this.collapseBelow()))
    effect(() => this.controller.setPhone(this.phone()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="sidebar"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'sidebar', controller: this.controller, agent: {'actions':{'select':'Go to a page: pass the item id.','expand':'Open or close a sub-menu: pass its id.','toggle':'Collapse the sidebar, or bring it back.','filter':'Show only the items whose name holds these words; pass an empty string for all.','move':'Switch to another workspace: pass its id.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
