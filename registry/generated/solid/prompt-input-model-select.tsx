// Generated from registry/prompt-input/prompt-input.spec.mjs: edit the spec, then run `pnpm generate`.
// The model picker, when `models` are given.
import { For, Show } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { usePromptInputContext } from './prompt-input-context'

export interface PromptInputModelSelectProps {
}

export function PromptInputModelSelect() {
  const { state } = usePromptInputContext('ModelSelect')

  return (
    <Show when={state().models.length > 0}>
      <select data-slot="prompt-input-model" aria-label="Model">
        <For each={state().models} keyed={(m: any) => m.id}>
          {(m$: () => any) => (
            <option value={m$().id}>{m$().label}</option>
          )}
        </For>
      </select>
    </Show>
  )
}
