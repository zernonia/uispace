/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { PhotoSphere } from '@registry/react/photo-sphere'
import { useLog } from '../../components/react/log'
import { worldPhotos } from '../items'

export function Example() {
  const log = useLog()
  return (
    <PhotoSphere items={worldPhotos} label={'Places we went'} onSelect={(e) => log(e.item.label)} />
  )
}
