/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ImageAnnotator } from '@registry/react/image-annotator'
import { useLog } from '../../components/react/log'
import { deskPhoto, deskPins, annotatorMe } from '../items'

export function Example() {
  const log = useLog()
  return (
    <ImageAnnotator src={deskPhoto} pins={deskPins} me={annotatorMe} alt={'A desk by the window, before the shoot'} readonly={true} onChange={(e) => log(`${e.action}: ${e.pin.notes.at(-1)?.text ?? ""}`)} />
  )
}
