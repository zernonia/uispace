'use client'
// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// The bottom of the sidebar, which stays put while the items scroll.
import { type ReactNode } from 'react'
import { useSidebarContext } from './sidebar-context'

export interface SidebarFooterProps {

  children?: ReactNode
}

export function SidebarFooter(props: SidebarFooterProps) {
  const {  } = useSidebarContext('Footer')

  return (
    <div data-slot="sidebar-foot">{props.children}</div>
  )
}
