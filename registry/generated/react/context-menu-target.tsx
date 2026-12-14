'use client'
// Generated from registry/context-menu/context-menu.spec.mjs: edit the spec, then run `pnpm generate`.
// The area that opens the menu: right-click, long-press, Shift+F10 or the menu key. Its children are the area.
import { type ReactNode } from 'react'
import { useContextMenuContext } from './context-menu-context'

export interface ContextMenuTargetProps {

  children?: ReactNode
}

export function ContextMenuTarget(props: ContextMenuTargetProps) {
  const {  } = useContextMenuContext('Target')

  return (
    <div data-slot="context-menu-target" tabIndex={0} aria-haspopup="menu">{props.children}</div>
  )
}
