// Generated from registry/prompt-input/prompt-input.spec.mjs: edit the spec, then run `pnpm generate`.
// PromptInput as parts: one import for the root and every part.
import { PromptInputRootElement, definePromptInputRoot } from './prompt-input-root'
import { PromptInputAttachmentsElement, definePromptInputAttachments } from './prompt-input-attachments'
import { PromptInputTextareaElement, definePromptInputTextarea } from './prompt-input-textarea'
import { PromptInputToolbarElement, definePromptInputToolbar } from './prompt-input-toolbar'
import { PromptInputAttachElement, definePromptInputAttach } from './prompt-input-attach'
import { PromptInputModelSelectElement, definePromptInputModelSelect } from './prompt-input-model-select'
import { PromptInputSubmitElement, definePromptInputSubmit } from './prompt-input-submit'

export { PromptInputRootElement, definePromptInputRoot, PromptInputAttachmentsElement, definePromptInputAttachments, PromptInputTextareaElement, definePromptInputTextarea, PromptInputToolbarElement, definePromptInputToolbar, PromptInputAttachElement, definePromptInputAttach, PromptInputModelSelectElement, definePromptInputModelSelect, PromptInputSubmitElement, definePromptInputSubmit }
/** Registers <us-prompt-input-root> and its parts, the root first. */
export function definePromptInputParts() {
  definePromptInputRoot()
  definePromptInputAttachments()
  definePromptInputTextarea()
  definePromptInputToolbar()
  definePromptInputAttach()
  definePromptInputModelSelect()
  definePromptInputSubmit()
}
