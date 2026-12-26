// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// The sidebar as parts: holds the current page, the open sub-menus and the collapse, and reports `valueChange` and `collapsedChange`. Write the groups and items out inside a Nav.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createSidebar, type SidebarGroup } from '@uispace/core/sidebar'
import { SidebarContext } from './sidebar-context'

export interface SidebarRootProps {
  groups?: SidebarGroup[]
  value?: string
  collapsed?: boolean
  collapseBelow?: number
  onValueChange?: (event: { value: string }) => void
  onCollapsedChange?: (event: { collapsed: boolean }) => void
  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function SidebarRoot(props: SidebarRootProps) {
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
    <SidebarContext value={{ controller, state }}>
      <aside data-slot="sidebar" data-us="" ref={root} data-collapsed={state().collapsed ? '' : undefined} data-narrow={state().narrow} class={props.class}>{props.children}</aside>
    </SidebarContext>
  )
}
