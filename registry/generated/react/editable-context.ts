'use client'
// Generated from registry/editable/editable.spec.mjs: edit the spec, then run `pnpm generate`.
// The context EditableRoot shares with its parts.
import { createContext, useContext } from 'react'
import type { createEditable } from '@uispace/core/editable'

type Controller = ReturnType<typeof createEditable>
type State = ReturnType<Controller['getState']>

export interface EditableContextValue {
  controller: Controller
  state: State
}

export const EditableContext = /* @__PURE__ */ createContext<EditableContextValue | null>(null)

export function useEditableContext(part: string): EditableContextValue {
  const value = useContext(EditableContext)
  if (!value) throw new Error(`<Editable${part}> must be inside <EditableRoot>`)
  return value
}
