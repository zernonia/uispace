// Generated from registry/editable/editable.spec.mjs: edit the spec, then run `pnpm generate`.
// Editable as parts: one import for the root and every part.
import { EditableRootElement, defineEditableRoot } from './editable-root'
import { EditablePreviewElement, defineEditablePreview } from './editable-preview'
import { EditableInputElement, defineEditableInput } from './editable-input'
import { EditableEditElement, defineEditableEdit } from './editable-edit'
import { EditableSubmitElement, defineEditableSubmit } from './editable-submit'
import { EditableCancelElement, defineEditableCancel } from './editable-cancel'

export { EditableRootElement, defineEditableRoot, EditablePreviewElement, defineEditablePreview, EditableInputElement, defineEditableInput, EditableEditElement, defineEditableEdit, EditableSubmitElement, defineEditableSubmit, EditableCancelElement, defineEditableCancel }
/** Registers <us-editable-root> and its parts, the root first. */
export function defineEditableParts() {
  defineEditableRoot()
  defineEditablePreview()
  defineEditableInput()
  defineEditableEdit()
  defineEditableSubmit()
  defineEditableCancel()
}
