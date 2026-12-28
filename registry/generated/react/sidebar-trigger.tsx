'use client'
// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// Collapses the sidebar, and brings it back.
import { useSidebarContext } from './sidebar-context'

export interface SidebarTriggerProps {
}

export function SidebarTrigger() {
  const { controller, state } = useSidebarContext('Trigger')

  return (
    <button type="button" data-slot="sidebar-toggle" aria-label={state.toggleLabel} data-tip={state.toggleLabel} aria-expanded={state.expanded ? 'true' : 'false'} onClick={() => controller.toggle()}></button>
  )
}
