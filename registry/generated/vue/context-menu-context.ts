// Generated from registry/context-menu/context-menu.spec.mjs: edit the spec, then run `pnpm generate`.
// The context ContextMenuRoot shares with its parts.
import { inject, provide, type InjectionKey, type ShallowRef } from 'vue'
import type { createContextMenu } from '@uispace/core/context-menu'

type Controller = ReturnType<typeof createContextMenu>
type State = ReturnType<Controller['getState']>

export interface ContextMenuContextValue {
  controller: Controller
  state: Readonly<ShallowRef<State>>
}

const key: InjectionKey<ContextMenuContextValue> = Symbol('ContextMenu')

export const provideContextMenuContext = (value: ContextMenuContextValue) => provide(key, value)

export function useContextMenuContext(part: string): ContextMenuContextValue {
  const value = inject(key, null)
  if (!value) throw new Error(`<ContextMenu${part}> must be inside <ContextMenuRoot>`)
  return value
}
