// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { PhotoEditor } from '@registry/solid/photo-editor'
import { useLog } from '../../components/solid/log'
import { editorPhoto, savedPhoto } from '../items'

export function Example() {
  const log = useLog()
  return (
    <PhotoEditor image={editorPhoto} alt={'Sea stacks off a black beach'} maxSize={2400} doneLabel={'Done'} onSave={(e) => log(savedPhoto(e))} />
  )
}
