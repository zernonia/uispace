// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { EditablePreview, EditableInput, EditableEdit, EditableSubmit, EditableCancel, EditableRoot } from '@registry/solid/editable-parts'
import { useLog } from '../../components/solid/log'

export function Example() {
  const log = useLog()
  return (
    <div class="demo-scene scene-field">
      <img class="scene-wide" alt="" src="https://images.unsplash.com/photo-1600759487717-62bbb608106e?auto=format&amp;fit=crop&amp;w=720&amp;h=300&amp;q=75" /><small class="scene-eyebrow">Album name</small>
      <EditableRoot value={'Lavender, July'} onValueChange={(e) => log(`Renamed to “${e.value}”`)}>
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
