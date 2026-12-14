'use client'
// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// The navigation; the pill glides to the current page inside it.
import { type ReactNode } from 'react'
import { useSidebarContext } from './sidebar-context'

export interface SidebarNavProps {

  children?: ReactNode
}

export function SidebarNav(props: SidebarNavProps) {
  const {  } = useSidebarContext('Nav')

  return (
    <nav data-slot="sidebar-nav" aria-label="Main">
      <span data-slot="sidebar-pill" aria-hidden="true"></span>
      {props.children}
    </nav>
  )
}
