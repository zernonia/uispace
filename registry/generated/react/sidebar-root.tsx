'use client'
// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// The sidebar as parts: holds the current page, the open sub-menus and the collapse, and reports `valueChange` and `collapsedChange`. Write the groups and items out inside a Nav.
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import { createSidebar, type SidebarGroup } from '@uispace/core/sidebar'
import { SidebarContext } from './sidebar-context'

export interface SidebarRootProps {
  groups?: SidebarGroup[]
  value?: string
  collapsed?: boolean
  collapseBelow?: number
  onValueChange?: (event: { value: string }) => void
  onCollapsedChange?: (event: { collapsed: boolean }) => void
  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function SidebarRoot(props: SidebarRootProps) {
  const [controller] = useState(() => createSidebar({ groups: props.groups, value: props.value, collapsed: props.collapsed, collapseBelow: props.collapseBelow }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['aside']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onValueChange: props.onValueChange, onCollapsedChange: props.onCollapsedChange })
  })
  useEffect(() => controller.setGroups(props.groups), [controller, props.groups])
  useEffect(() => controller.setValue(props.value), [controller, props.value])
  useEffect(() => controller.setCollapsed(props.collapsed), [controller, props.collapsed])
  useEffect(() => controller.setCollapseBelow(props.collapseBelow), [controller, props.collapseBelow])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'sidebar', controller: controller, agent: {'actions':{'select':'Go to a page: pass the item id.','expand':'Open or close a sub-menu: pass its id.','toggle':'Collapse the sidebar to icons, or expand it.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <SidebarContext.Provider value={{ controller, state }}>
      <aside data-slot="sidebar" data-us="" ref={root} data-collapsed={state.collapsed ? '' : undefined} data-narrow={state.narrow} className={props.className}>{props.children}</aside>
    </SidebarContext.Provider>
  )
}
