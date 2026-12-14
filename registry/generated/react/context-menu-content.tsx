'use client'
// Generated from registry/context-menu/context-menu.spec.mjs: edit the spec, then run `pnpm generate`.
// The menu, drawn at the pointer while open. Holds items and separators; arrows move between them.
import { type CSSProperties, type ReactNode } from 'react'
import { useContextMenuContext } from './context-menu-context'

export interface ContextMenuContentProps {

  children?: ReactNode
}

export function ContextMenuContent(props: ContextMenuContentProps) {
  const { state } = useContextMenuContext('Content')

  return (
    <>
      {state.open ? (
        <div role="menu" tabIndex={-1} data-slot="context-menu-content" style={{ '--menu-x': state.x + 'px', '--menu-y': state.y + 'px' } as CSSProperties}>{props.children}</div>
      ) : null}
    </>
  )
}
