/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { PhotoSphere } from '@registry/react/photo-sphere'
import { useLog } from '../../components/react/log'
import { worldPhotos, crewSphere } from '../items'

export function Example() {
  const log = useLog()
  return (
    <PhotoSphere items={crewSphere} label={'The crew'} spin={-9} onSelect={(e) => log(e.item.label)} />
  )
}
