// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// App navigation in labelled groups, with nested items that unfold, an active pill that glides to the current page, and a collapse to icons.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createSidebar, type SidebarGroup } from '@uispace/core/sidebar'

export interface SidebarProps {
  groups?: SidebarGroup[]
  value?: string
  collapsed?: boolean
  collapseBelow?: number
  onValueChange?: (event: { value: string }) => void
  onCollapsedChange?: (event: { collapsed: boolean }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function Sidebar(props: SidebarProps) {
  const controller = createSidebar({
    groups: props.groups,
    value: props.value,
    collapsed: props.collapsed,
    collapseBelow: props.collapseBelow,
    onValueChange: (event) => props.onValueChange?.(event),
    onCollapsedChange: (event) => props.onCollapsedChange?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['aside']

  createEffect(() => props.groups, (value) => controller.setGroups(value))
  createEffect(() => props.value, (value) => controller.setValue(value))
  createEffect(() => props.collapsed, (value) => controller.setCollapsed(value))
  createEffect(() => props.collapseBelow, (value) => controller.setCollapseBelow(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'sidebar', controller: controller, agent: {'actions':{'select':'Go to a page: pass the item id.','expand':'Open or close a sub-menu: pass its id.','toggle':'Collapse the sidebar to icons, or expand it.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <aside data-slot="sidebar" data-us="" ref={root} data-collapsed={state().collapsed ? '' : undefined} data-narrow={state().narrow} class={props.class}>
      <div data-slot="sidebar-head">
        <span data-slot="sidebar-brand"><i aria-hidden="true"></i><b>Northwind</b></span>
        <button type="button" data-slot="sidebar-toggle" aria-label={state().toggleLabel} aria-expanded={state().expanded ? 'true' : 'false'} onClick={() => controller.toggle()}></button>
      </div>
      <nav data-slot="sidebar-nav" aria-label="Main">
        <span data-slot="sidebar-pill" aria-hidden="true"></span>
        <For each={state().groups} keyed={(group: any) => group.id}>
          {(group$: () => any) => (
            <div data-slot="sidebar-group">
              <p data-slot="sidebar-label">{group$().label}</p>
              <ul>
                <For each={group$().rows} keyed={(row: any) => row.id}>
                  {(row$: () => any) => (
                    <li data-slot="sidebar-item" data-open={row$().open ? '' : undefined}>
                      <button type="button" data-slot="sidebar-link" title={row$().label} aria-current={row$().active && !row$().hasChildren ? 'page' : undefined} aria-expanded={row$().hasChildren ? (row$().open ? 'true' : 'false') : undefined} data-active={row$().active ? '' : undefined} onClick={() => controller.select(row$().id)}>
                        <span data-slot="sidebar-icon" aria-hidden="true">{row$().icon}</span>
                        <span data-slot="sidebar-text">{row$().label}</span>
                        <Show when={row$().badge}>
                          <span data-slot="sidebar-badge">{row$().badge}</span>
                        </Show>
                        <Show when={row$().hasChildren}>
                          <span data-slot="sidebar-caret" aria-hidden="true"></span>
                        </Show>
                      </button>
                      <Show when={row$().hasChildren}>
                        <div data-slot="sidebar-sub">
                          <ul>
                            <For each={row$().children} keyed={(child: any) => child.id}>
                              {(child$: () => any) => (
                                <li>
                                  <button type="button" data-slot="sidebar-sublink" aria-current={child$().active ? 'page' : undefined} tabindex={row$().open ? 0 : -1} onClick={() => controller.select(child$().id)}>{child$().label}</button>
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
          )}
        </For>
      </nav>
    </aside>
  )
}
