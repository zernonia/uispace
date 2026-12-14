/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { EditablePreview, EditableInput, EditableEdit, EditableSubmit, EditableCancel, EditableRoot } from '@registry/react/editable-parts'
import { useLog } from '../../components/react/log'

export function Example() {
  const log = useLog()
  return (
    <div className="demo-scene scene-field">
      <small className="scene-eyebrow">Project name</small>
      <EditableRoot value={'Untitled project'} onValueChange={(e) => log(`Renamed to “${e.value}”`)}>
        <EditablePreview />
        <EditableInput />
        <EditableEdit />
        <EditableSubmit>Save</EditableSubmit>
        <EditableCancel />
      </EditableRoot>
      <p className="scene-hint">Click to rename · Enter saves · Esc cancels</p>
    </div>
  )
}
