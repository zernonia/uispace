// Generated from registry/editable/editable.spec.mjs: edit the spec, then run `pnpm generate`.
// The context EditableRoot shares with its parts.
import { inject, provide, type InjectionKey, type ShallowRef } from 'vue'
import type { createEditable } from '@uispace/core/editable'

type Controller = ReturnType<typeof createEditable>
type State = ReturnType<Controller['getState']>

export interface EditableContextValue {
  controller: Controller
  state: Readonly<ShallowRef<State>>
}

const key: InjectionKey<EditableContextValue> = Symbol('Editable')

export const provideEditableContext = (value: EditableContextValue) => provide(key, value)

export function useEditableContext(part: string): EditableContextValue {
  const value = inject(key, null)
  if (!value) throw new Error(`<Editable${part}> must be inside <EditableRoot>`)
  return value
}
