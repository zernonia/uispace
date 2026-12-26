'use client'
// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// App navigation in labelled groups, with nested items that unfold, an active pill that glides to the current page, and a collapse to icons.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createSidebar, type SidebarGroup } from '@uispace/core/sidebar'

export interface SidebarProps {
  groups?: SidebarGroup[]
  value?: string
  collapsed?: boolean
  collapseBelow?: number
  onValueChange?: (event: { value: string }) => void
  onCollapsedChange?: (event: { collapsed: boolean }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function Sidebar(props: SidebarProps) {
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
    <aside data-slot="sidebar" data-us="" ref={root} data-collapsed={state.collapsed ? '' : undefined} data-narrow={state.narrow} className={props.className}>
      <div data-slot="sidebar-head">
        <span data-slot="sidebar-brand"><i aria-hidden="true"></i><b>Northwind</b></span>
        <button type="button" data-slot="sidebar-toggle" aria-label={state.toggleLabel} aria-expanded={state.expanded ? 'true' : 'false'} onClick={() => controller.toggle()}></button>
      </div>
      <nav data-slot="sidebar-nav" aria-label="Main">
        <span data-slot="sidebar-pill" aria-hidden="true"></span>
        {state.groups.map((group) => (
          <div key={group.id} data-slot="sidebar-group">
            <p data-slot="sidebar-label">{group.label}</p>
            <ul>
              {group.rows.map((row) => (
                <li key={row.id} data-slot="sidebar-item" data-open={row.open ? '' : undefined}>
                  <button type="button" data-slot="sidebar-link" title={row.label} aria-current={row.active && !row.hasChildren ? 'page' : undefined} aria-expanded={row.hasChildren ? (row.open ? 'true' : 'false') : undefined} data-active={row.active ? '' : undefined} onClick={() => controller.select(row.id)}>
                    <span data-slot="sidebar-icon" aria-hidden="true">{row.icon}</span>
                    <span data-slot="sidebar-text">{row.label}</span>
                    {row.badge ? (
                      <span data-slot="sidebar-badge">{row.badge}</span>
                    ) : null}
                    {row.hasChildren ? (
                      <span data-slot="sidebar-caret" aria-hidden="true"></span>
                    ) : null}
                  </button>
                  {row.hasChildren ? (
                    <div data-slot="sidebar-sub">
                      <ul>
                        {row.children.map((child) => (
                          <li key={child.id}>
                            <button type="button" data-slot="sidebar-sublink" aria-current={child.active ? 'page' : undefined} tabIndex={row.open ? 0 : -1} onClick={() => controller.select(child.id)}>{child.label}</button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  )
}
