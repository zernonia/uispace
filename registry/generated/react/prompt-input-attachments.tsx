'use client'
// Generated from registry/prompt-input/prompt-input.spec.mjs: edit the spec, then run `pnpm generate`.
// The attached files, as chips with a remove button; hidden while there are none.
import { usePromptInputContext } from './prompt-input-context'

export interface PromptInputAttachmentsProps {
}

export function PromptInputAttachments() {
  const { controller, state } = usePromptInputContext('Attachments')

  return (
    <>
      {state.files.length > 0 ? (
        <ul data-slot="prompt-input-files">
          {state.files.map((file) => (
            <li key={file.id} data-slot="prompt-input-chip">
              <span>{file.name}</span>
              <button type="button" aria-label={'Remove ' + file.name} onClick={() => controller.detach(file.id)}></button>
            </li>
          ))}
        </ul>
      ) : null}
    </>
  )
}
