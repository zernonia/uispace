// Generated from registry/editable/editable.spec.mjs: edit the spec, then run `pnpm generate`.
// The context EditableRoot shares with its parts.
import { getContext, setContext } from 'svelte'
import type { createEditable } from '@uispace/core/editable'

type Controller = ReturnType<typeof createEditable>
type State = ReturnType<Controller['getState']>

export interface EditableContextValue {
  controller: Controller
  readonly state: State
}

const key = Symbol('Editable')

export const setEditableContext = (value: EditableContextValue) => setContext(key, value)

export function getEditableContext(part: string): EditableContextValue {
  const value = getContext<EditableContextValue | undefined>(key)
  if (!value) throw new Error(`<Editable${part}> must be inside <EditableRoot>`)
  return value
}
