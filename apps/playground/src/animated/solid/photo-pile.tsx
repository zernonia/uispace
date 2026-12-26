// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { PhotoPile } from '@registry/solid/photo-pile'
import { useLog } from '../../components/solid/log'
import { pilePhotos } from '../items'

export function Example() {
  const log = useLog()
  return (
    <PhotoPile photos={pilePhotos} label={'Iceland, winter'} onPick={(e) => log(`Picked up ${e.id}`)} />
  )
}
