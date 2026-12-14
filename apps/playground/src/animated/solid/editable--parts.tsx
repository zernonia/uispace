// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { EditablePreview, EditableInput, EditableEdit, EditableSubmit, EditableCancel, EditableRoot } from '@registry/solid/editable-parts'
import { useLog } from '../../components/solid/log'

export function Example() {
  const log = useLog()
  return (
    <div class="demo-scene scene-field">
      <small class="scene-eyebrow">Project name</small>
      <EditableRoot value={'Untitled project'} onValueChange={(e) => log(`Renamed to “${e.value}”`)}>
        <EditablePreview />
        <EditableInput />
        <EditableEdit />
        <EditableSubmit>Save</EditableSubmit>
        <EditableCancel />
      </EditableRoot>
      <p class="scene-hint">Click to rename · Enter saves · Esc cancels</p>
    </div>
  )
}
