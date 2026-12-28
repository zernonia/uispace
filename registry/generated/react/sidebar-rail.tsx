'use client'
// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// The edge: drag it (or use the arrow keys) to resize, past the smallest width to collapse, double-click for the first width.
import { useSidebarContext } from './sidebar-context'

export interface SidebarRailProps {
}

export function SidebarRail() {
  const { state } = useSidebarContext('Rail')

  return (
    <div data-slot="sidebar-rail" role="separator" tabIndex={0} aria-orientation="vertical" aria-label="Sidebar width" aria-valuenow={state.width} aria-valuemin={state.minWidth} aria-valuemax={state.maxWidth}></div>
  )
}
