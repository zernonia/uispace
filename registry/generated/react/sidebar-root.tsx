'use client'
// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// The sidebar as parts: holds the current page, the open sub-menus, the collapse, the width and the filter, and reports what changes. Write the groups and items out inside a Nav.
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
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
  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function SidebarRoot(props: SidebarRootProps) {
  const [controller] = useState(() => createSidebar({ groups: props.groups, value: props.value, variant: props.variant, side: props.side, collapsed: props.collapsed, collapse: props.collapse, submenu: props.submenu, resizable: props.resizable, width: props.width, minWidth: props.minWidth, maxWidth: props.maxWidth, shortcut: props.shortcut, brand: props.brand, logo: props.logo, search: props.search, workspaces: props.workspaces, workspace: props.workspace, user: props.user, collapseBelow: props.collapseBelow, phone: props.phone }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['aside']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onValueChange: props.onValueChange, onCollapsedChange: props.onCollapsedChange, onWidthChange: props.onWidthChange, onWorkspaceChange: props.onWorkspaceChange, onAction: props.onAction })
  })
  useEffect(() => controller.setGroups(props.groups), [controller, props.groups])
  useEffect(() => controller.setValue(props.value), [controller, props.value])
  useEffect(() => controller.setVariant(props.variant), [controller, props.variant])
  useEffect(() => controller.setSide(props.side), [controller, props.side])
  useEffect(() => controller.setCollapsed(props.collapsed), [controller, props.collapsed])
  useEffect(() => controller.setCollapse(props.collapse), [controller, props.collapse])
  useEffect(() => controller.setSubmenu(props.submenu), [controller, props.submenu])
  useEffect(() => controller.setResizable(props.resizable), [controller, props.resizable])
  useEffect(() => controller.setWidth(props.width), [controller, props.width])
  useEffect(() => controller.setMinWidth(props.minWidth), [controller, props.minWidth])
  useEffect(() => controller.setMaxWidth(props.maxWidth), [controller, props.maxWidth])
  useEffect(() => controller.setShortcut(props.shortcut), [controller, props.shortcut])
  useEffect(() => controller.setBrand(props.brand), [controller, props.brand])
  useEffect(() => controller.setLogo(props.logo), [controller, props.logo])
  useEffect(() => controller.setSearch(props.search), [controller, props.search])
  useEffect(() => controller.setWorkspaces(props.workspaces), [controller, props.workspaces])
  useEffect(() => controller.setWorkspace(props.workspace), [controller, props.workspace])
  useEffect(() => controller.setUser(props.user), [controller, props.user])
  useEffect(() => controller.setCollapseBelow(props.collapseBelow), [controller, props.collapseBelow])
  useEffect(() => controller.setPhone(props.phone), [controller, props.phone])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'sidebar', controller: controller, agent: {'actions':{'select':'Go to a page: pass the item id.','expand':'Open or close a sub-menu: pass its id.','toggle':'Collapse the sidebar, or bring it back.','filter':'Show only the items whose name holds these words; pass an empty string for all.','move':'Switch to another workspace: pass its id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <SidebarContext.Provider value={{ controller, state }}>
      <aside data-slot="sidebar" data-us="" ref={root} data-variant={state.variant} data-side={state.side} data-submenu={state.submenu} data-collapsed={state.collapsed ? '' : undefined} data-hidden={state.hidden} data-narrow={state.narrow} data-drawer={state.drawer} className={props.className}>
        {props.children}
        <span data-slot="sidebar-tip" aria-hidden="true"></span>
      </aside>
    </SidebarContext.Provider>
  )
}
