// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// The context SidebarRoot shares with its parts.
import { inject, provide, type InjectionKey, type ShallowRef } from 'vue'
import type { createSidebar } from '@uispace/core/sidebar'

type Controller = ReturnType<typeof createSidebar>
type State = ReturnType<Controller['getState']>

export interface SidebarContextValue {
  controller: Controller
  state: Readonly<ShallowRef<State>>
}

const key: InjectionKey<SidebarContextValue> = Symbol('Sidebar')

export const provideSidebarContext = (value: SidebarContextValue) => provide(key, value)

export function useSidebarContext(part: string): SidebarContextValue {
  const value = inject(key, null)
  if (!value) throw new Error(`<Sidebar${part}> must be inside <SidebarRoot>`)
  return value
}
