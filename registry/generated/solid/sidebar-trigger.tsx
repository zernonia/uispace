// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// Collapses the sidebar to icons, and back.
import type { JSX } from '@solidjs/web'
import { useSidebarContext } from './sidebar-context'

export interface SidebarTriggerProps {
}

export function SidebarTrigger() {
  const { controller, state } = useSidebarContext('Trigger')

  return (
    <button type="button" data-slot="sidebar-toggle" aria-label={state().toggleLabel} aria-expanded={state().collapsed ? 'false' : 'true'} onClick={() => controller.toggle()}></button>
  )
}
