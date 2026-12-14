'use client'
// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// An item that unfolds to SubItems: `value` names it, `label` and `icon` show on its row.
import { type ReactNode } from 'react'
import { useSidebarContext } from './sidebar-context'

export interface SidebarSubProps {
  value: string
  label: string
  icon?: string

  children?: ReactNode
}

export function SidebarSub(props: SidebarSubProps) {
  const { controller, state } = useSidebarContext('Sub')

  return (
    <li data-slot="sidebar-item" data-open={state.openIds.includes(props.value) ? '' : undefined}>
      <button type="button" data-slot="sidebar-link" title={props.label} aria-expanded={state.openIds.includes(props.value) ? 'true' : 'false'} onClick={() => controller.expand(props.value)}>
        <span data-slot="sidebar-icon" aria-hidden="true">{props.icon ?? ''}</span>
        <span data-slot="sidebar-text">{props.label}</span>
        <span data-slot="sidebar-caret" aria-hidden="true"></span>
      </button>
      <div data-slot="sidebar-sub" inert={!state.openIds.includes(props.value)}><ul>{props.children}</ul></div>
    </li>
  )
}
