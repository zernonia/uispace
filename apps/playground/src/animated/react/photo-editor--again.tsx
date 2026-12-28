/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { PhotoEditor } from '@registry/react/photo-editor'
import { useLog } from '../../components/react/log'
import { editorPhoto, savedPhoto, lakePhoto, lakeEdits } from '../items'

export function Example() {
  const log = useLog()
  return (
    <PhotoEditor image={lakePhoto} alt={'A desk by the window'} maxSize={2400} doneLabel={'Done'} edits={lakeEdits} tab={'draw'} onSave={(e) => log(savedPhoto(e))} />
  )
}
