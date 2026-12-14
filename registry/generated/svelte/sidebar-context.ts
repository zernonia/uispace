// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// The context SidebarRoot shares with its parts.
import { getContext, setContext } from 'svelte'
import type { createSidebar } from '@uispace/core/sidebar'

type Controller = ReturnType<typeof createSidebar>
type State = ReturnType<Controller['getState']>

export interface SidebarContextValue {
  controller: Controller
  readonly state: State
}

const key = Symbol('Sidebar')

export const setSidebarContext = (value: SidebarContextValue) => setContext(key, value)

export function getSidebarContext(part: string): SidebarContextValue {
  const value = getContext<SidebarContextValue | undefined>(key)
  if (!value) throw new Error(`<Sidebar${part}> must be inside <SidebarRoot>`)
  return value
}
