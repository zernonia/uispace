'use client'
// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// An item with pages under it, which unfold or slide in: `value` names it, `label` and `icon` show on its row.
import { type CSSProperties, type ReactNode } from 'react'
import { useSidebarContext } from './sidebar-context'

export interface SidebarSubProps {
  value: string
  label: string
  icon?: string
  tint?: string

  children?: ReactNode
}

export function SidebarSub(props: SidebarSubProps) {
  const { controller, state } = useSidebarContext('Sub')

  return (
    <li data-slot="sidebar-item" data-value={props.value} data-open={state.openIds.includes(props.value) ? '' : undefined}>
      <button type="button" data-slot="sidebar-link" aria-expanded={state.openIds.includes(props.value) ? 'true' : 'false'} onClick={() => controller.expand(props.value)}>
        <span data-slot="sidebar-icon" aria-hidden="true" data-tint={(props.tint ?? '') ? '' : undefined} style={{ '--sidebar-tint': (props.tint ?? '') || 'transparent' } as CSSProperties}>
          {controller.icon((props.icon ?? '')).path ? (
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d={controller.icon((props.icon ?? '')).path}></path></svg>
          ) : (
            <>
              {controller.icon((props.icon ?? '')).src ? (
                <img alt="" src={controller.icon((props.icon ?? '')).src} />
              ) : (
                <>
                  {controller.icon((props.icon ?? '')).text}
                </>
              )}
            </>
          )}
        </span>
        <span data-slot="sidebar-text">{props.label}</span>
        <span data-slot="sidebar-caret" aria-hidden="true"></span>
      </button>
      <div data-slot="sidebar-sub" inert={!(state.openIds.includes(props.value))}>
        <button type="button" data-slot="sidebar-back" onClick={() => controller.expand(props.value)}>{props.label}</button>
        <ul>{props.children}</ul>
      </div>
    </li>
  )
}
