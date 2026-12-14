// Generated from registry/context-menu/context-menu.spec.mjs: edit the spec, then run `pnpm generate`.
// The context ContextMenuRoot shares with its parts.
import { getContext, setContext } from 'svelte'
import type { createContextMenu } from '@uispace/core/context-menu'

type Controller = ReturnType<typeof createContextMenu>
type State = ReturnType<Controller['getState']>

export interface ContextMenuContextValue {
  controller: Controller
  readonly state: State
}

const key = Symbol('ContextMenu')

export const setContextMenuContext = (value: ContextMenuContextValue) => setContext(key, value)

export function getContextMenuContext(part: string): ContextMenuContextValue {
  const value = getContext<ContextMenuContextValue | undefined>(key)
  if (!value) throw new Error(`<ContextMenu${part}> must be inside <ContextMenuRoot>`)
  return value
}
