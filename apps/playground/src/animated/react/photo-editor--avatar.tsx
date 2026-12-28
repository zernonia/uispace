/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { PhotoEditor } from '@registry/react/photo-editor'
import { useLog } from '../../components/react/log'
import { editorPhoto, savedPhoto } from '../items'

export function Example() {
  const log = useLog()
  return (
    <PhotoEditor image={editorPhoto} alt={'Sea stacks off a black beach'} maxSize={512} doneLabel={'Set as cover'} tabs={['crop']} aspects={[{ label: 'Square', value: 1 }]} type={'image/webp'} onSave={(e) => log(savedPhoto(e))} />
  )
}
