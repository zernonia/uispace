// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { GalleryCoverflow } from '@registry/solid/gallery-coverflow'
import { useLog } from '../../components/solid/log'
import { galleryItems } from '../items'

export function Example() {
  const log = useLog()
  return (
    <GalleryCoverflow heading={'Field notes'} subheading={'A year of photographs, one place at a time.'} items={galleryItems} onChange={(e) => log(`Showing ${e.id}`)} />
  )
}
