// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// App navigation: groups, sub-menus that unfold or slide in, a pill that glides to the current page. Collapses to icons or hides and peeks back, resizes by its edge, filters as you type.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createSidebar, type SidebarGroup, type SidebarChoice, type SidebarUser, type SidebarVariant, type SidebarChange } from '@uispace/core/sidebar'

import { Menu, MenuContent, MenuItem, MenuTrigger } from '@ui-sdk/solid/menu'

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
  class?: string
}

export function Sidebar(props: SidebarProps) {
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
    <aside data-slot="sidebar" data-us="" ref={root} data-variant={state().variant} data-side={state().side} data-submenu={state().submenu} data-collapsed={state().collapsed ? '' : undefined} data-hidden={state().hidden} data-narrow={state().narrow} data-drawer={state().drawer} class={props.class}>
      <div data-slot="sidebar-head">
        <Show when={state().workspaces.length} fallback={<>
          <Show when={state().brand}>
            <span data-slot="sidebar-brand">
              <span data-slot="sidebar-face" aria-hidden="true">
                <Show when={controller.icon((state().logo || state().brand.slice(0, 1))).path} fallback={<>
                  <Show when={controller.icon((state().logo || state().brand.slice(0, 1))).src} fallback={<>
                    {controller.icon((state().logo || state().brand.slice(0, 1))).text}
                  </>}>
                    <img alt="" src={controller.icon((state().logo || state().brand.slice(0, 1))).src} />
                  </Show>
                </>}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d={controller.icon((state().logo || state().brand.slice(0, 1))).path}></path>
                  </svg>
                </Show>
              </span>
              <b>{state().brand}</b>
            </span>
          </Show>
        </>}>
          <Menu onAction={($value: any) => controller.move($value)}>
            <MenuTrigger data-part="sidebar-switch" data-tip={state().place}>
              <span data-slot="sidebar-face" aria-hidden="true" data-tint={state().placeTint ? '' : undefined} style={{ '--sidebar-tint': state().placeTint || 'transparent' }}>
                <Show when={controller.icon(state().placeIcon).path} fallback={<>
                  <Show when={controller.icon(state().placeIcon).src} fallback={<>
                    {controller.icon(state().placeIcon).text}
                  </>}>
                    <img alt="" src={controller.icon(state().placeIcon).src} />
                  </Show>
                </>}>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d={controller.icon(state().placeIcon).path}></path></svg>
                </Show>
              </span>
              <span data-slot="sidebar-who">
                <b>{state().place}</b>
                <Show when={state().placeDetail}>
                  <small>{state().placeDetail}</small>
                </Show>
              </span>
              <span data-slot="sidebar-updown" aria-hidden="true"></span>
            </MenuTrigger>
            <MenuContent data-part="sidebar-menu" aria-label="Workspaces" data-us="" side="bottom" align="start">
              <For each={state().workspaces} keyed={(w: any) => w.id}>
                {(w$: () => any) => (
                  <MenuItem data-part="sidebar-choice" data-current={w$().id === state().workspace ? '' : undefined} aria-current={w$().id === state().workspace ? 'true' : undefined} value={w$().id}>
                    <span data-slot="sidebar-face" aria-hidden="true" data-tint={(w$().tint ?? '') ? '' : undefined} style={{ '--sidebar-tint': (w$().tint ?? '') || 'transparent' }}>
                      <Show when={controller.icon(w$().icon ?? w$().label.slice(0, 1)).path} fallback={<>
                        <Show when={controller.icon(w$().icon ?? w$().label.slice(0, 1)).src} fallback={<>
                          {controller.icon(w$().icon ?? w$().label.slice(0, 1)).text}
                        </>}>
                          <img alt="" src={controller.icon(w$().icon ?? w$().label.slice(0, 1)).src} />
                        </Show>
                      </>}>
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <path d={controller.icon(w$().icon ?? w$().label.slice(0, 1)).path}></path>
                        </svg>
                      </Show>
                    </span>
                    <span data-slot="sidebar-who">
                      <b>{w$().label}</b>
                      <Show when={(w$().detail ?? '')}>
                        <small>{(w$().detail ?? '')}</small>
                      </Show>
                    </span>
                  </MenuItem>
                )}
              </For>
            </MenuContent>
          </Menu>
        </Show>
        <Show when={state().canToggle}>
          <button type="button" data-slot="sidebar-toggle" aria-label={state().toggleLabel} data-tip={state().toggleLabel} aria-expanded={state().expanded ? 'true' : 'false'} onClick={() => controller.toggle()}></button>
        </Show>
      </div>
      <Show when={state().search}>
        <label data-slot="sidebar-search" data-tip={state().search}>
          <input type="text" autocomplete="off" placeholder={state().search} aria-label={state().search} />
        </label>
      </Show>
      <nav data-slot="sidebar-nav" aria-label="Main">
        <span data-slot="sidebar-pill" aria-hidden="true"></span>
        <For each={state().groups} keyed={(group: any) => group.id}>
          {(group$: () => any) => (
            <div data-slot="sidebar-group" data-closed={group$().closed ? '' : undefined}>
              <Show when={group$().collapsible} fallback={<>
                <Show when={group$().label}>
                  <p data-slot="sidebar-label">{group$().label}</p>
                </Show>
              </>}>
                <button type="button" data-slot="sidebar-label" aria-expanded={group$().closed ? 'false' : 'true'} onClick={() => controller.fold(group$().id, group$().closed)}>
                  {group$().label}
                  <span data-slot="sidebar-caret" aria-hidden="true"></span>
                </button>
              </Show>
              <div data-slot="sidebar-list" inert={group$().closed}>
                <ul>
                  <For each={group$().rows} keyed={(row: any) => row.id}>
                    {(row$: () => any) => (
                      <li data-slot="sidebar-item" data-value={row$().id} data-open={row$().open ? '' : undefined}>
                        <Show when={row$().href} fallback={<button type="button" data-slot="sidebar-link" aria-current={row$().active && !row$().hasChildren ? 'page' : undefined} aria-expanded={row$().hasChildren ? (row$().open ? 'true' : 'false') : undefined} data-active={row$().active ? '' : undefined} onClick={() => controller.select(row$().id)}>
                          <span data-slot="sidebar-icon" aria-hidden="true" data-tint={row$().tint ? '' : undefined} style={{ '--sidebar-tint': row$().tint || 'transparent' }}>
                            <Show when={controller.icon(row$().icon).path} fallback={<>
                              <Show when={controller.icon(row$().icon).src} fallback={<>
                                {controller.icon(row$().icon).text}
                              </>}>
                                <img alt="" src={controller.icon(row$().icon).src} />
                              </Show>
                            </>}>
                              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={controller.icon(row$().icon).path}></path></svg>
                            </Show>
                            <Show when={row$().status}>
                              <i data-slot="sidebar-status" data-status={row$().status}></i>
                            </Show>
                          </span>
                          <span data-slot="sidebar-text">{row$().label}</span>
                          <Show when={row$().hint}>
                            <span data-slot="sidebar-hint">{row$().hint}</span>
                          </Show>
                          <Show when={row$().badge}>
                            <span data-slot="sidebar-badge">{row$().badge}</span>
                          </Show>
                          <Show when={row$().hasChildren}>
                            <span data-slot="sidebar-caret" aria-hidden="true"></span>
                          </Show>
                        </button>}>
                          <a data-slot="sidebar-link" href={row$().href} aria-current={row$().active && !row$().hasChildren ? 'page' : undefined} aria-expanded={row$().hasChildren ? (row$().open ? 'true' : 'false') : undefined} data-active={row$().active ? '' : undefined} onClick={() => controller.select(row$().id)}>
                            <span data-slot="sidebar-icon" aria-hidden="true" data-tint={row$().tint ? '' : undefined} style={{ '--sidebar-tint': row$().tint || 'transparent' }}>
                              <Show when={controller.icon(row$().icon).path} fallback={<>
                                <Show when={controller.icon(row$().icon).src} fallback={<>
                                  {controller.icon(row$().icon).text}
                                </>}>
                                  <img alt="" src={controller.icon(row$().icon).src} />
                                </Show>
                              </>}>
                                <svg viewBox="0 0 24 24" aria-hidden="true"><path d={controller.icon(row$().icon).path}></path></svg>
                              </Show>
                              <Show when={row$().status}>
                                <i data-slot="sidebar-status" data-status={row$().status}></i>
                              </Show>
                            </span>
                            <span data-slot="sidebar-text">{row$().label}</span>
                            <Show when={row$().hint}>
                              <span data-slot="sidebar-hint">{row$().hint}</span>
                            </Show>
                            <Show when={row$().badge}>
                              <span data-slot="sidebar-badge">{row$().badge}</span>
                            </Show>
                            <Show when={row$().hasChildren}>
                              <span data-slot="sidebar-caret" aria-hidden="true"></span>
                            </Show>
                          </a>
                        </Show>
                        <Show when={row$().action}>
                          <button type="button" data-slot="sidebar-action" aria-label={row$().action + ': ' + row$().label} onClick={() => controller.act(row$().id)}></button>
                        </Show>
                        <Show when={row$().hasChildren}>
                          <div data-slot="sidebar-sub" inert={!(row$().open)}>
                            <button type="button" data-slot="sidebar-back" onClick={() => controller.expand(row$().id)}>{row$().label}</button>
                            <ul>
                              <For each={row$().children} keyed={(child: any) => child.id}>
                                {(child$: () => any) => (
                                  <li>
                                    <Show when={child$().href} fallback={<button type="button" data-slot="sidebar-sublink" aria-current={child$().active ? 'page' : undefined} onClick={() => controller.select(child$().id)}>
                                      <span data-slot="sidebar-text">{child$().label}</span>
                                      <Show when={child$().badge}>
                                        <span data-slot="sidebar-badge">{child$().badge}</span>
                                      </Show>
                                    </button>}>
                                      <a data-slot="sidebar-sublink" href={child$().href} aria-current={child$().active ? 'page' : undefined} onClick={() => controller.select(child$().id)}>
                                        <span data-slot="sidebar-text">{child$().label}</span>
                                        <Show when={child$().badge}>
                                          <span data-slot="sidebar-badge">{child$().badge}</span>
                                        </Show>
                                      </a>
                                    </Show>
                                  </li>
                                )}
                              </For>
                            </ul>
                          </div>
                        </Show>
                      </li>
                    )}
                  </For>
                </ul>
              </div>
            </div>
          )}
        </For>
        <p data-slot="sidebar-empty" role="status">Nothing found</p>
      </nav>
      <Show when={state().userName}>
        <div data-slot="sidebar-foot">
          <Menu onAction={($value: any) => controller.act($value, 'account')}>
            <MenuTrigger data-part="sidebar-switch" data-tip={state().userName}>
              <span data-slot="sidebar-face" data-round="" aria-hidden="true">
                <Show when={state().userImage} fallback={<>
                  {state().userName.slice(0, 1)}
                </>}>
                  <img alt="" src={state().userImage} />
                </Show>
              </span>
              <span data-slot="sidebar-who">
                <b>{state().userName}</b>
                <Show when={state().userDetail}>
                  <small>{state().userDetail}</small>
                </Show>
              </span>
              <span data-slot="sidebar-updown" aria-hidden="true"></span>
            </MenuTrigger>
            <MenuContent data-part="sidebar-menu" aria-label="Account" data-us="" side="top" align="start">
              <For each={state().userMenu} keyed={(m: any) => m.id}>
                {(m$: () => any) => (
                  <MenuItem data-part="sidebar-choice" value={m$().id}>
                    <Show when={m$().icon}>
                      <span data-slot="sidebar-face" aria-hidden="true" data-tint={(m$().tint ?? '') ? '' : undefined} style={{ '--sidebar-tint': (m$().tint ?? '') || 'transparent' }}>
                        <Show when={controller.icon((m$().icon ?? '')).path} fallback={<>
                          <Show when={controller.icon((m$().icon ?? '')).src} fallback={<>
                            {controller.icon((m$().icon ?? '')).text}
                          </>}>
                            <img alt="" src={controller.icon((m$().icon ?? '')).src} />
                          </Show>
                        </>}>
                          <svg viewBox="0 0 24 24" aria-hidden="true"><path d={controller.icon((m$().icon ?? '')).path}></path></svg>
                        </Show>
                      </span>
                    </Show>
                    <span data-slot="sidebar-who">
                      <b>{m$().label}</b>
                      <Show when={(m$().detail ?? '')}>
                        <small>{(m$().detail ?? '')}</small>
                      </Show>
                    </span>
                  </MenuItem>
                )}
              </For>
            </MenuContent>
          </Menu>
        </div>
      </Show>
      <Show when={state().resizable}>
        <div data-slot="sidebar-rail" role="separator" tabindex="0" aria-orientation="vertical" aria-label="Sidebar width" aria-valuenow={state().width} aria-valuemin={state().minWidth} aria-valuemax={state().maxWidth}></div>
      </Show>
      <span data-slot="sidebar-tip" aria-hidden="true"></span>
    </aside>
  )
}
