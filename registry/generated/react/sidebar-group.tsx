'use client'
// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// A labelled group of items.
import { type ReactNode } from 'react'
import { useSidebarContext } from './sidebar-context'

export interface SidebarGroupProps {
  label: string

  children?: ReactNode
}

export function SidebarGroup(props: SidebarGroupProps) {
  const {  } = useSidebarContext('Group')

  return (
    <div data-slot="sidebar-group">
      <p data-slot="sidebar-label">{props.label}</p>
      <ul>{props.children}</ul>
    </div>
  )
}
