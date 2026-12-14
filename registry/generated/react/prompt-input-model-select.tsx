'use client'
// Generated from registry/prompt-input/prompt-input.spec.mjs: edit the spec, then run `pnpm generate`.
// The model picker, when `models` are given.
import { usePromptInputContext } from './prompt-input-context'

export interface PromptInputModelSelectProps {
}

export function PromptInputModelSelect() {
  const { state } = usePromptInputContext('ModelSelect')

  return (
    <>
      {state.models.length > 0 ? (
        <select data-slot="prompt-input-model" aria-label="Model">
          {state.models.map((m) => (
            <option key={m.id} value={m.id}>{m.label}</option>
          ))}
        </select>
      ) : null}
    </>
  )
}
