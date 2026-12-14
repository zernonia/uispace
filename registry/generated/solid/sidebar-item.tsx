// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// A page: `value` names it, `icon` shows when collapsed, `badge` counts. Its children are the label.
import { Show } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { useSidebarContext } from './sidebar-context'

export interface SidebarItemProps {
  value: string
  icon?: string
  badge?: string

  children?: JSX.Element
}

export function SidebarItem(props: SidebarItemProps) {
  const { controller, state } = useSidebarContext('Item')

  return (
    <li data-slot="sidebar-item">
      <button type="button" data-slot="sidebar-link" aria-current={state().value === props.value ? 'page' : undefined} data-active={state().value === props.value ? '' : undefined} onClick={() => controller.select(props.value)}>
        <span data-slot="sidebar-icon" aria-hidden="true">{props.icon ?? ''}</span>
        <span data-slot="sidebar-text">{props.children}</span>
        <Show when={props.badge}>
          <span data-slot="sidebar-badge">{props.badge ?? ''}</span>
        </Show>
      </button>
    </li>
  )
}
