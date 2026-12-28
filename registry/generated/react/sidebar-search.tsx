'use client'
// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// A field that filters the items as you type; Enter opens the first.
import { useSidebarContext } from './sidebar-context'

export interface SidebarSearchProps {
  placeholder?: string
}

export function SidebarSearch(props: SidebarSearchProps) {
  const {  } = useSidebarContext('Search')

  return (
    <label data-slot="sidebar-search" data-tip={(props.placeholder ?? 'Search')}>
      <input type="text" autoComplete="off" placeholder={(props.placeholder ?? 'Search')} aria-label={(props.placeholder ?? 'Search')} />
    </label>
  )
}
