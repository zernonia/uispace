'use client'
// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// The context SidebarRoot shares with its parts.
import { createContext, useContext } from 'react'
import type { createSidebar } from '@uispace/core/sidebar'

type Controller = ReturnType<typeof createSidebar>
type State = ReturnType<Controller['getState']>

export interface SidebarContextValue {
  controller: Controller
  state: State
}

export const SidebarContext = /* @__PURE__ */ createContext<SidebarContextValue | null>(null)

export function useSidebarContext(part: string): SidebarContextValue {
  const value = useContext(SidebarContext)
  if (!value) throw new Error(`<Sidebar${part}> must be inside <SidebarRoot>`)
  return value
}
