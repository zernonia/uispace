// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// The sidebar as parts: holds the current page, the open sub-menus, the collapse, the width and the filter, and reports what changes. Write the groups and items out inside a Nav.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createSidebar, type SidebarGroup, type SidebarChoice, type SidebarUser, type SidebarVariant, type SidebarChange } from '@uispace/core/sidebar'
import { SidebarContext } from './sidebar-context'

export interface SidebarRootProps {
  groups?: SidebarGroup[]
  value?: string
  variant?: SidebarVariant
  side?: 'left' | 'right'
  collapsed?: boolean
  collapse?: 'icons' | 'hidden' | 'none'
  submenu?: 'unfold' | 'drill'
  resizable?: boolean
  width?: number
  minWidth?: number
  maxWidth?: number
  shortcut?: string
  brand?: string
  logo?: string
  search?: string
  workspaces?: SidebarChoice[]
  workspace?: string
  user?: SidebarUser
  collapseBelow?: number
  phone?: 'bar' | 'drawer'
  onValueChange?: (event: SidebarChange) => void
  onCollapsedChange?: (event: { collapsed: boolean }) => void
  onWidthChange?: (event: { width: number }) => void
  onWorkspaceChange?: (event: { value: string }) => void
  onAction?: (event: { value: string; from: 'item' | 'account' }) => void
  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function SidebarRoot(props: SidebarRootProps) {
  const controller = createSidebar({
    groups: props.groups,
    value: props.value,
    variant: props.variant,
    side: props.side,
    collapsed: props.collapsed,
    collapse: props.collapse,
    submenu: props.submenu,
    resizable: props.resizable,
    width: props.width,
    minWidth: props.minWidth,
    maxWidth: props.maxWidth,
    shortcut: props.shortcut,
    brand: props.brand,
    logo: props.logo,
    search: props.search,
    workspaces: props.workspaces,
    workspace: props.workspace,
    user: props.user,
    collapseBelow: props.collapseBelow,
    phone: props.phone,
    onValueChange: (event) => props.onValueChange?.(event),
    onCollapsedChange: (event) => props.onCollapsedChange?.(event),
    onWidthChange: (event) => props.onWidthChange?.(event),
    onWorkspaceChange: (event) => props.onWorkspaceChange?.(event),
    onAction: (event) => props.onAction?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['aside']

  createEffect(() => props.groups, (value) => controller.setGroups(value))
  createEffect(() => props.value, (value) => controller.setValue(value))
  createEffect(() => props.variant, (value) => controller.setVariant(value))
  createEffect(() => props.side, (value) => controller.setSide(value))
  createEffect(() => props.collapsed, (value) => controller.setCollapsed(value))
  createEffect(() => props.collapse, (value) => controller.setCollapse(value))
  createEffect(() => props.submenu, (value) => controller.setSubmenu(value))
  createEffect(() => props.resizable, (value) => controller.setResizable(value))
  createEffect(() => props.width, (value) => controller.setWidth(value))
  createEffect(() => props.minWidth, (value) => controller.setMinWidth(value))
  createEffect(() => props.maxWidth, (value) => controller.setMaxWidth(value))
  createEffect(() => props.shortcut, (value) => controller.setShortcut(value))
  createEffect(() => props.brand, (value) => controller.setBrand(value))
  createEffect(() => props.logo, (value) => controller.setLogo(value))
  createEffect(() => props.search, (value) => controller.setSearch(value))
  createEffect(() => props.workspaces, (value) => controller.setWorkspaces(value))
  createEffect(() => props.workspace, (value) => controller.setWorkspace(value))
  createEffect(() => props.user, (value) => controller.setUser(value))
  createEffect(() => props.collapseBelow, (value) => controller.setCollapseBelow(value))
  createEffect(() => props.phone, (value) => controller.setPhone(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'sidebar', controller: controller, agent: {'actions':{'select':'Go to a page: pass the item id.','expand':'Open or close a sub-menu: pass its id.','toggle':'Collapse the sidebar, or bring it back.','filter':'Show only the items whose name holds these words; pass an empty string for all.','move':'Switch to another workspace: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <SidebarContext value={{ controller, state }}>
      <aside data-slot="sidebar" data-us="" ref={root} data-variant={state().variant} data-side={state().side} data-submenu={state().submenu} data-collapsed={state().collapsed ? '' : undefined} data-hidden={state().hidden} data-narrow={state().narrow} data-drawer={state().drawer} class={props.class}>
        {props.children}
        <span data-slot="sidebar-tip" aria-hidden="true"></span>
      </aside>
    </SidebarContext>
  )
}
