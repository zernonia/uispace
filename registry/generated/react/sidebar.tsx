'use client'
// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// App navigation: groups, sub-menus that unfold or slide in, a pill that glides to the current page. Collapses to icons or hides and peeks back, resizes by its edge, filters as you type.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createSidebar, type SidebarGroup, type SidebarChoice, type SidebarUser, type SidebarVariant, type SidebarChange } from '@uispace/core/sidebar'

import { Menu, MenuContent, MenuItem, MenuTrigger } from '@ui-sdk/react/menu'

export interface SidebarProps {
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

  /** Added to the root element's classes. */
  className?: string
}

export function Sidebar(props: SidebarProps) {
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
    <aside data-slot="sidebar" data-us="" ref={root} data-variant={state.variant} data-side={state.side} data-submenu={state.submenu} data-collapsed={state.collapsed ? '' : undefined} data-hidden={state.hidden} data-narrow={state.narrow} data-drawer={state.drawer} className={props.className}>
      <div data-slot="sidebar-head">
        {state.workspaces.length ? (
          <Menu onAction={($value: any) => controller.move($value)}>
            <MenuTrigger data-part="sidebar-switch" data-tip={state.place}>
              <span data-slot="sidebar-face" aria-hidden="true" data-tint={state.placeTint ? '' : undefined} style={{ '--sidebar-tint': state.placeTint || 'transparent' } as CSSProperties}>
                {controller.icon(state.placeIcon).path ? (
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d={controller.icon(state.placeIcon).path}></path></svg>
                ) : (
                  <>
                    {controller.icon(state.placeIcon).src ? (
                      <img alt="" src={controller.icon(state.placeIcon).src} />
                    ) : (
                      <>
                        {controller.icon(state.placeIcon).text}
                      </>
                    )}
                  </>
                )}
              </span>
              <span data-slot="sidebar-who">
                <b>{state.place}</b>
                {state.placeDetail ? (
                  <small>{state.placeDetail}</small>
                ) : null}
              </span>
              <span data-slot="sidebar-updown" aria-hidden="true"></span>
            </MenuTrigger>
            <MenuContent data-part="sidebar-menu" aria-label="Workspaces" data-us="" side="bottom" align="start">
              {state.workspaces.map((w) => (
                <MenuItem key={w.id} data-part="sidebar-choice" data-current={w.id === state.workspace ? '' : undefined} aria-current={w.id === state.workspace ? 'true' : undefined} value={w.id}>
                  <span data-slot="sidebar-face" aria-hidden="true" data-tint={(w.tint ?? '') ? '' : undefined} style={{ '--sidebar-tint': (w.tint ?? '') || 'transparent' } as CSSProperties}>
                    {controller.icon(w.icon ?? w.label.slice(0, 1)).path ? (
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d={controller.icon(w.icon ?? w.label.slice(0, 1)).path}></path>
                      </svg>
                    ) : (
                      <>
                        {controller.icon(w.icon ?? w.label.slice(0, 1)).src ? (
                          <img alt="" src={controller.icon(w.icon ?? w.label.slice(0, 1)).src} />
                        ) : (
                          <>
                            {controller.icon(w.icon ?? w.label.slice(0, 1)).text}
                          </>
                        )}
                      </>
                    )}
                  </span>
                  <span data-slot="sidebar-who">
                    <b>{w.label}</b>
                    {(w.detail ?? '') ? (
                      <small>{(w.detail ?? '')}</small>
                    ) : null}
                  </span>
                </MenuItem>
              ))}
            </MenuContent>
          </Menu>
        ) : (
          <>
            {state.brand ? (
              <span data-slot="sidebar-brand">
                <span data-slot="sidebar-face" aria-hidden="true">
                  {controller.icon((state.logo || state.brand.slice(0, 1))).path ? (
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d={controller.icon((state.logo || state.brand.slice(0, 1))).path}></path>
                    </svg>
                  ) : (
                    <>
                      {controller.icon((state.logo || state.brand.slice(0, 1))).src ? (
                        <img alt="" src={controller.icon((state.logo || state.brand.slice(0, 1))).src} />
                      ) : (
                        <>
                          {controller.icon((state.logo || state.brand.slice(0, 1))).text}
                        </>
                      )}
                    </>
                  )}
                </span>
                <b>{state.brand}</b>
              </span>
            ) : null}
          </>
        )}
        {state.canToggle ? (
          <button type="button" data-slot="sidebar-toggle" aria-label={state.toggleLabel} data-tip={state.toggleLabel} aria-expanded={state.expanded ? 'true' : 'false'} onClick={() => controller.toggle()}></button>
        ) : null}
      </div>
      {state.search ? (
        <label data-slot="sidebar-search" data-tip={state.search}>
          <input type="text" autoComplete="off" placeholder={state.search} aria-label={state.search} />
        </label>
      ) : null}
      <nav data-slot="sidebar-nav" aria-label="Main">
        <span data-slot="sidebar-pill" aria-hidden="true"></span>
        {state.groups.map((group) => (
          <div key={group.id} data-slot="sidebar-group" data-closed={group.closed ? '' : undefined}>
            {group.collapsible ? (
              <button type="button" data-slot="sidebar-label" aria-expanded={group.closed ? 'false' : 'true'} onClick={() => controller.fold(group.id, group.closed)}>
                {group.label}
                <span data-slot="sidebar-caret" aria-hidden="true"></span>
              </button>
            ) : (
              <>
                {group.label ? (
                  <p data-slot="sidebar-label">{group.label}</p>
                ) : null}
              </>
            )}
            <div data-slot="sidebar-list" inert={group.closed}>
              <ul>
                {group.rows.map((row) => (
                  <li key={row.id} data-slot="sidebar-item" data-value={row.id} data-open={row.open ? '' : undefined}>
                    {row.href ? (
                      <a data-slot="sidebar-link" href={row.href} aria-current={row.active && !row.hasChildren ? 'page' : undefined} aria-expanded={row.hasChildren ? (row.open ? 'true' : 'false') : undefined} data-active={row.active ? '' : undefined} onClick={() => controller.select(row.id)}>
                        <span data-slot="sidebar-icon" aria-hidden="true" data-tint={row.tint ? '' : undefined} style={{ '--sidebar-tint': row.tint || 'transparent' } as CSSProperties}>
                          {controller.icon(row.icon).path ? (
                            <svg viewBox="0 0 24 24" aria-hidden="true"><path d={controller.icon(row.icon).path}></path></svg>
                          ) : (
                            <>
                              {controller.icon(row.icon).src ? (
                                <img alt="" src={controller.icon(row.icon).src} />
                              ) : (
                                <>
                                  {controller.icon(row.icon).text}
                                </>
                              )}
                            </>
                          )}
                          {row.status ? (
                            <i data-slot="sidebar-status" data-status={row.status}></i>
                          ) : null}
                        </span>
                        <span data-slot="sidebar-text">{row.label}</span>
                        {row.hint ? (
                          <span data-slot="sidebar-hint">{row.hint}</span>
                        ) : null}
                        {row.badge ? (
                          <span data-slot="sidebar-badge">{row.badge}</span>
                        ) : null}
                        {row.hasChildren ? (
                          <span data-slot="sidebar-caret" aria-hidden="true"></span>
                        ) : null}
                      </a>
                    ) : (
                      <button type="button" data-slot="sidebar-link" aria-current={row.active && !row.hasChildren ? 'page' : undefined} aria-expanded={row.hasChildren ? (row.open ? 'true' : 'false') : undefined} data-active={row.active ? '' : undefined} onClick={() => controller.select(row.id)}>
                        <span data-slot="sidebar-icon" aria-hidden="true" data-tint={row.tint ? '' : undefined} style={{ '--sidebar-tint': row.tint || 'transparent' } as CSSProperties}>
                          {controller.icon(row.icon).path ? (
                            <svg viewBox="0 0 24 24" aria-hidden="true"><path d={controller.icon(row.icon).path}></path></svg>
                          ) : (
                            <>
                              {controller.icon(row.icon).src ? (
                                <img alt="" src={controller.icon(row.icon).src} />
                              ) : (
                                <>
                                  {controller.icon(row.icon).text}
                                </>
                              )}
                            </>
                          )}
                          {row.status ? (
                            <i data-slot="sidebar-status" data-status={row.status}></i>
                          ) : null}
                        </span>
                        <span data-slot="sidebar-text">{row.label}</span>
                        {row.hint ? (
                          <span data-slot="sidebar-hint">{row.hint}</span>
                        ) : null}
                        {row.badge ? (
                          <span data-slot="sidebar-badge">{row.badge}</span>
                        ) : null}
                        {row.hasChildren ? (
                          <span data-slot="sidebar-caret" aria-hidden="true"></span>
                        ) : null}
                      </button>
                    )}
                    {row.action ? (
                      <button type="button" data-slot="sidebar-action" aria-label={row.action + ': ' + row.label} onClick={() => controller.act(row.id)}></button>
                    ) : null}
                    {row.hasChildren ? (
                      <div data-slot="sidebar-sub" inert={!(row.open)}>
                        <button type="button" data-slot="sidebar-back" onClick={() => controller.expand(row.id)}>{row.label}</button>
                        <ul>
                          {row.children.map((child) => (
                            <li key={child.id}>
                              {child.href ? (
                                <a data-slot="sidebar-sublink" href={child.href} aria-current={child.active ? 'page' : undefined} onClick={() => controller.select(child.id)}>
                                  <span data-slot="sidebar-text">{child.label}</span>
                                  {child.badge ? (
                                    <span data-slot="sidebar-badge">{child.badge}</span>
                                  ) : null}
                                </a>
                              ) : (
                                <button type="button" data-slot="sidebar-sublink" aria-current={child.active ? 'page' : undefined} onClick={() => controller.select(child.id)}>
                                  <span data-slot="sidebar-text">{child.label}</span>
                                  {child.badge ? (
                                    <span data-slot="sidebar-badge">{child.badge}</span>
                                  ) : null}
                                </button>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
        <p data-slot="sidebar-empty" role="status">Nothing found</p>
      </nav>
      {state.userName ? (
        <div data-slot="sidebar-foot">
          <Menu onAction={($value: any) => controller.act($value, 'account')}>
            <MenuTrigger data-part="sidebar-switch" data-tip={state.userName}>
              <span data-slot="sidebar-face" data-round="" aria-hidden="true">
                {state.userImage ? (
                  <img alt="" src={state.userImage} />
                ) : (
                  <>
                    {state.userName.slice(0, 1)}
                  </>
                )}
              </span>
              <span data-slot="sidebar-who">
                <b>{state.userName}</b>
                {state.userDetail ? (
                  <small>{state.userDetail}</small>
                ) : null}
              </span>
              <span data-slot="sidebar-updown" aria-hidden="true"></span>
            </MenuTrigger>
            <MenuContent data-part="sidebar-menu" aria-label="Account" data-us="" side="top" align="start">
              {state.userMenu.map((m) => (
                <MenuItem key={m.id} data-part="sidebar-choice" value={m.id}>
                  {m.icon ? (
                    <span data-slot="sidebar-face" aria-hidden="true" data-tint={(m.tint ?? '') ? '' : undefined} style={{ '--sidebar-tint': (m.tint ?? '') || 'transparent' } as CSSProperties}>
                      {controller.icon((m.icon ?? '')).path ? (
                        <svg viewBox="0 0 24 24" aria-hidden="true"><path d={controller.icon((m.icon ?? '')).path}></path></svg>
                      ) : (
                        <>
                          {controller.icon((m.icon ?? '')).src ? (
                            <img alt="" src={controller.icon((m.icon ?? '')).src} />
                          ) : (
                            <>
                              {controller.icon((m.icon ?? '')).text}
                            </>
                          )}
                        </>
                      )}
                    </span>
                  ) : null}
                  <span data-slot="sidebar-who">
                    <b>{m.label}</b>
                    {(m.detail ?? '') ? (
                      <small>{(m.detail ?? '')}</small>
                    ) : null}
                  </span>
                </MenuItem>
              ))}
            </MenuContent>
          </Menu>
        </div>
      ) : null}
      {state.resizable ? (
        <div data-slot="sidebar-rail" role="separator" tabIndex={0} aria-orientation="vertical" aria-label="Sidebar width" aria-valuenow={state.width} aria-valuemin={state.minWidth} aria-valuemax={state.maxWidth}></div>
      ) : null}
      <span data-slot="sidebar-tip" aria-hidden="true"></span>
    </aside>
  )
}
