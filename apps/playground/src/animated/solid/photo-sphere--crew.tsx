// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { PhotoSphere } from '@registry/solid/photo-sphere'
import { useLog } from '../../components/solid/log'
import { worldPhotos, crewSphere } from '../items'

export function Example() {
  const log = useLog()
  return (
    <PhotoSphere items={crewSphere} label={'The crew'} spin={-9} onSelect={(e) => log(e.item.label)} />
  )
}
