'use client'
// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// A labelled group of items. `collapsible` lets people fold it away by its label; `closed` starts it folded.
import { type ReactNode } from 'react'
import { useSidebarContext } from './sidebar-context'

export interface SidebarGroupProps {
  label?: string
  collapsible?: boolean
  closed?: boolean

  children?: ReactNode
}

export function SidebarGroup(props: SidebarGroupProps) {
  const { controller, state } = useSidebarContext('Group')

  return (
    <div data-slot="sidebar-group" data-closed={(!state.query && (state.closed[props.label ?? ''] ?? !!props.closed)) ? '' : undefined}>
      {props.collapsible ? (
        <button type="button" data-slot="sidebar-label" aria-expanded={(!state.query && (state.closed[props.label ?? ''] ?? !!props.closed)) ? 'false' : 'true'} onClick={() => controller.fold(props.label ?? '', state.closed[props.label ?? ''] ?? !!props.closed)}>
          {(props.label ?? '')}
          <span data-slot="sidebar-caret" aria-hidden="true"></span>
        </button>
      ) : (
        <>
          {(props.label ?? '') ? (
            <p data-slot="sidebar-label">{(props.label ?? '')}</p>
          ) : null}
        </>
      )}
      <div data-slot="sidebar-list" inert={(!state.query && (state.closed[props.label ?? ''] ?? !!props.closed))}><ul>{props.children}</ul></div>
    </div>
  )
}
