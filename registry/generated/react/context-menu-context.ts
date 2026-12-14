'use client'
// Generated from registry/context-menu/context-menu.spec.mjs: edit the spec, then run `pnpm generate`.
// The context ContextMenuRoot shares with its parts.
import { createContext, useContext } from 'react'
import type { createContextMenu } from '@uispace/core/context-menu'

type Controller = ReturnType<typeof createContextMenu>
type State = ReturnType<Controller['getState']>

export interface ContextMenuContextValue {
  controller: Controller
  state: State
}

export const ContextMenuContext = /* @__PURE__ */ createContext<ContextMenuContextValue | null>(null)

export function useContextMenuContext(part: string): ContextMenuContextValue {
  const value = useContext(ContextMenuContext)
  if (!value) throw new Error(`<ContextMenu${part}> must be inside <ContextMenuRoot>`)
  return value
}
