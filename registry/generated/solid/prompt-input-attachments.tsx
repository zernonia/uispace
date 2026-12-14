// Generated from registry/prompt-input/prompt-input.spec.mjs: edit the spec, then run `pnpm generate`.
// The attached files, as chips with a remove button; hidden while there are none.
import { For, Show } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { usePromptInputContext } from './prompt-input-context'

export interface PromptInputAttachmentsProps {
}

export function PromptInputAttachments() {
  const { controller, state } = usePromptInputContext('Attachments')

  return (
    <Show when={state().files.length > 0}>
      <ul data-slot="prompt-input-files">
        <For each={state().files} keyed={(file: any) => file.id}>
          {(file$: () => any) => (
            <li data-slot="prompt-input-chip">
              <span>{file$().name}</span>
              <button type="button" aria-label={'Remove ' + file$().name} onClick={() => controller.detach(file$().id)}></button>
            </li>
          )}
        </For>
      </ul>
    </Show>
  )
}
